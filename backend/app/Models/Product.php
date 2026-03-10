<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Product extends Model
{
    protected $fillable = [
        'name',
        'category',
        'price',
        'stock_qty',
        'unit',
        'image_url',
    ];

    public function cartItems(): HasMany
    {
       return $this->hasMany(CartItem::class);
    }
}
