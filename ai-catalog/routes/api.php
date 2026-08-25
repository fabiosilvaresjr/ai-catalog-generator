<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\MarketingCopyController;
use App\Http\Controllers\AuthController;

// ==========================================
// ROTAS PÚBLICAS
// ==========================================

// login
Route::post('/login', [AuthController::class, 'login']);

// Vitrine 
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);


// ==========================================
// ROTAS PROTEGIDAS
// ==========================================
Route::middleware('auth:sanctum')->group(function () {

    // Identificação e Logout
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);

    // CRUD de Produtos 
    Route::post('/products', [ProductController::class, 'store']);
    Route::put('/products/{id}', [ProductController::class, 'update']);
    Route::delete('/products/{id}', [ProductController::class, 'destroy']);

    // IA e Edição de Marketing
    Route::post('/marketing-copys', [MarketingCopyController::class, 'store']);
    Route::put('/marketing-copys/{id}', [MarketingCopyController::class, 'update']);
});