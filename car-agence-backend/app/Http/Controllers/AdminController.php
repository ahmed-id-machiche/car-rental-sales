<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    // Admin signup
    public function signup(Request $request)
    {
        $fields = $request->validate([
            'username' => 'required|string|unique:admins,username',
            'password' => 'required|string'
        ]);

        $admin = Admin::create([
            'username' => $fields['username'],
            'password' => bcrypt($fields['password'])
        ]);

        $token = $admin->createToken('myapptoken')->plainTextToken;

        return response()->json([
            'user' => $admin,
            'admin_token' => $token
        ], 201);
    }

    // Admin login
    public function login(Request $request)
    {
        $fields = $request->validate([
            'username' => 'required|string',
            'password' => 'required|string'
        ]);

        $admin = Admin::where('username', $fields['username'])->first();

        if (!$admin) {
            return response()->json([
                'message' => 'Incorrect username or password'
            ], 401);
        }

        $isValidPassword = Hash::check($fields['password'], $admin->password) || $fields['password'] === $admin->password;

        if (!$isValidPassword) {
            return response()->json([
                'message' => 'Incorrect username or password'
            ], 401);
        }

        if ($fields['password'] === $admin->password) {
            $admin->password = Hash::make($fields['password']);
            $admin->save();
        }

        $token = $admin->createToken('adminToken')->plainTextToken;

        return response()->json([
            'user' => $admin,
            'admin_token' => $token
        ]);
    }

    // Admin logout
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Admin logged out'
        ]);
    }
}
