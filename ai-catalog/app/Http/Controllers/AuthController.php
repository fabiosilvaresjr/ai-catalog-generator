<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller
{
    // LOGIN
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        $user = User::where('email', $request->email)->first();

        // Checa se o usuário existe e se a senha bate com o banco
        if (! $user || ! Hash::check($request->password, $user->password)) {
            return response()->json([
                'mensagem' => 'Credenciais inválidas. Verifique seu e-mail e senha.'
            ], 401);
        }

        // Cria o token de acesso exclusivo para este usuário
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'mensagem' => 'Login realizado com sucesso!',
            'access_token' => $token,
            'token_type' => 'Bearer',
            'user' => $user
        ]);
    }

    // LOGOUT
    public function logout(Request $request)
    {
        // Deleta os tokens do usuário que está fazendo a requisição
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'mensagem' => 'Logout realizado com sucesso!'
        ]);
    }

    // IDENTIFICAÇÃO
    public function me(Request $request)
    {
        return response()->json($request->user());
    }
}