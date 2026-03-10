<?php

namespace App\Services;

use App\Models\CartItem;
use Illuminate\Support\Collection;

class CartSummaryService
{
    /**
     * Calculate cart summary with subtotal, delivery charge, and grand total
     * 
     * DELIVERY LOGIC: ₹40 if subtotal < ₹500, otherwise free
     * 
     * @param Collection $cartItems
     * @return array
     */
    public function calculateSummary(Collection $cartItems): array
    {
        $subtotal = 0;
        
       foreach ($cartItems as $item) {
            $subtotal += $item->product->price * $item->quantity;
        }
        
        // KEY BUSINESS LOGIC FOR ASSESSMENT
        $delivery_charge = $subtotal < 500? 40 : 0;
        $grand_total = $subtotal + $delivery_charge;
        
        return [
            'items_count' => $cartItems->sum('quantity'),
            'subtotal' => round($subtotal, 2),
            'delivery_charge' => $delivery_charge,
            'grand_total' => round($grand_total, 2),
        ];
    }
}
