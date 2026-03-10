<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    /**
     * Display a listing of products.
     */
    public function index(): JsonResponse
    {
        $products = Product::all();
        
        return response()->json([
            'success' => true,
            'data' => ProductResource::collection($products)->resolve(),
        ]);
    }

    /**
     * Get all unique categories.
     */
    public function categories(): JsonResponse
    {
        $categories = Product::distinct()->pluck('category');
        
        return response()->json([
            'success' => true,
            'data' => $categories,
        ]);
    }
}
