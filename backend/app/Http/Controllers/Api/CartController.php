<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\CartItem;
use App\Services\CartSummaryService;
use App\Http\Requests\StoreCartRequest;
use App\Http\Resources\CartItemResource;
use Illuminate\Http\JsonResponse;

class CartController extends Controller
{
    protected $cartSummaryService;

    public function __construct(CartSummaryService $cartSummaryService)
    {
        $this->cartSummaryService = $cartSummaryService;
    }

    /**
     * Display all cart items.
     */
    public function index(): JsonResponse
    {
        $cartItems = CartItem::with('product')->get();
        
        return response()->json([
            'success' => true,
            'data' => CartItemResource::collection($cartItems)->resolve(),
        ]);
    }

    /**
     * Add item to cart or update quantity.
     */
    public function store(StoreCartRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $productId = $validated['product_id'];
        $requestedQuantity = $validated['quantity'];
        
        $product = Product::findOrFail($productId);
        $existingCartItem = CartItem::where('product_id', $productId)->first();
        
        // Calculate total requested quantity (existing + new)
        $totalRequestedQty = $existingCartItem 
            ? $existingCartItem->quantity + $requestedQuantity 
            : $requestedQuantity;
        
        // CRITICAL: Validate against stock quantity - ASSESSMENT REQUIREMENT
        if ($totalRequestedQty > $product->stock_qty) {
            return response()->json([
                'success' => false,
                'message' => 'Requested quantity exceeds available stock',
                'errors' => [
                    'quantity' => "Only {$product->stock_qty} {$product->unit}(s) available in stock"
                ]
            ], 422);
        }
        
        // Update existing cart item or create new one
        if ($existingCartItem) {
            $existingCartItem->update([
                'quantity' => $totalRequestedQty
            ]);
            
            $cartItem = $existingCartItem->fresh();
        } else {
            $cartItem = CartItem::create([
                'product_id' => $productId,
                'quantity' => $requestedQuantity,
            ]);
        }
        
        return response()->json([
            'success' => true,
            'message' => 'Item added to cart successfully',
            'data' => new CartItemResource($cartItem->load('product')),
        ], 201);
    }

    /**
     * Remove item from cart.
     */
    public function destroy(int $id): JsonResponse
    {
        $cartItem = CartItem::findOrFail($id);
        $cartItem->delete();
        
        return response()->json([
            'success' => true,
            'message' => 'Item removed from cart successfully',
        ]);
    }

    /**
     * Get cart summary with delivery calculation.
     */
    public function summary(): JsonResponse
    {
        $cartItems = CartItem::with('product')->get();
        $summary = $this->cartSummaryService->calculateSummary($cartItems);
        
        return response()->json([
            'success' => true,
            'data' => $summary,
        ]);
    }
}
