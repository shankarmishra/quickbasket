<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CartController;

/*
|--------------------------------------------------------------------------
| API Routes - Laravel Assessment Backend
|--------------------------------------------------------------------------
|
| All routes are prefixed with /api/v1 as per assessment requirements
| Named routes using'as' => 'api.' convention
|
*/

Route::group(['prefix' => 'v1', 'as' => 'api.'], function () {
    
    // Product routes
    Route::get('/products', [ProductController::class, 'index'])->name('products.index');
    Route::get('/products/categories', [ProductController::class, 'categories'])->name('products.categories');
    
    // Cart routes
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
    Route::delete('/cart/{id}', [CartController::class, 'destroy'])->name('cart.destroy');
    Route::get('/cart/summary', [CartController::class, 'summary'])->name('cart.summary');
});
