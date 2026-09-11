<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Password;

class UserController extends Controller
{
    public function signup(Request $request)
    {
        $validated = $request->validate([
            'firstname' => 'required|string|max:255',
            'lastname' => 'required|string|max:255',
            'telephone' => 'required|string|max:20',
            'email' => 'required|email|unique:users',
            'password' => 'required|string|min:8'
        ]);

        $user = User::create([
            'firstname' => $validated['firstname'],
            'lastname' => $validated['lastname'],
            'telephone' => $validated['telephone'],
            'email' => $validated['email'],
            'password' => bcrypt($validated['password'])
        ]);

        return response()->json($user, 201);
    }

    public function login(Request $request)
    {
        $fields = $request->validate([
            'email' => 'required|string',
            'password' => 'required|string'
        ]);

        // Check email
        $user = User::where('email', $fields['email'])->first();

        if (!$user) {
            return response([
                'message' => 'uncorrect email or password '
            ], 401);
        }

        $isValidPassword = Hash::check($fields['password'], $user->password) || $fields['password'] === $user->password;

        if (!$isValidPassword) {
            return response([
                'message' => 'uncorrect email or password '
            ], 401);
        }

        if ($fields['password'] === $user->password) {
            $user->password = Hash::make($fields['password']);
            $user->save();
        }

        $token = $user->createToken('myapptoken')->plainTextToken;

        $response = [
            'user' => $user,
            'token' => $token
        ];

        return response($response, 201);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return [
            'message' => 'Logged out'
        ];
    }



    public function update(Request $request, $id)
    {
        $user = User::find($id);

        if (!$user) {
            $response =  ['message' => 'No such user with this id'];
            return response($response, 400);
        }

        $fields = $request->validate([
            'firstname' => 'required|string',
            'lastname' => 'required|string',
            'telephone' => 'required|string',
            'email' => [
                'required',
                'string',
                'email',
                Rule::unique('users')->ignore($user->id),
            ],
        ]);

        $user->update($fields);

        return $user;
    }


    public function index()
    {
        return User::all();
    }

    public function destroy($id)
    {
        $user = User::find($id);
        if (!$user) {
            $response =  ['message' => 'No such user with this id'];
            return response($response, 400);
        }
        return $user->delete();
    }

    public function forgotPassword(Request $request)
    {
        // Validate email
        $request->validate([
            'email' => 'required|email|exists:users,email',
        ]);

        // Send reset link
        $status = Password::sendResetLink(
            $request->only('email')
        );

        if ($status === Password::RESET_LINK_SENT) {
            return response()->json([
                'message' => 'Password reset link sent to your email address.',
            ]);
        } else {
            return response()->json([
                'message' => 'Failed to send reset link.',
            ], 400);
        }
    }

}
