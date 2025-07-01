<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Laravel\Sanctum\PersonalAccessToken;

class AdminGuard
{
    public function handle(Request $request, Closure $next)
    {
        $accessToken = $request->bearerToken();

        if (!$accessToken) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        $token = PersonalAccessToken::findToken($accessToken);

        if (!$token || $token->tokenable_type !== 'App\\Models\\Admin') {
            return response()->json(['message' => 'Forbidden - Admins only'], 403);
        }

        // Allow request to continue
        return $next($request);
    }
}
