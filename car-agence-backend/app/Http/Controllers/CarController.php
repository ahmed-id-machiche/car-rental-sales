<?php

namespace App\Http\Controllers;

use App\Models\Car;
use Illuminate\Support\Str;
use Illuminate\Http\Request;

class CarController extends Controller
{
    // Get all cars, with optional filtering by type (rent/sale)
    public function index(Request $request)
    {
        $query = Car::query();

        // Optional filters
        if ($request->has('type')) {
            if ($request->type === 'rent') {
                $query->where('is_for_rent', true);
            } elseif ($request->type === 'sale') {
                $query->where('is_for_sale', true);
            }
        }

        $cars = $query->get();
        return response()->json(['success' => true, 'data' => $cars], 200);
    }

    // Show a single car by ID
    public function show($id)
    {
        $car = Car::find($id);

        if (!$car) {
            return response()->json(['message' => 'Car not found'], 404);
        }

        return response()->json($car);
    }

    // Store a new car (rental or for-sale)
    public function store(Request $request)
    {
        $validatedData = $request->validate([
            'brand' => 'required|string',
            'model' => 'required|string',
            'fuel_type' => 'required|string|in:gas,diesel,electric',
            'price' => 'required|numeric|min:0',
            'available' => 'required|boolean',
            'img' => 'required|image|mimes:jpeg,png,jpg|max:2048',
            'rating' => 'nullable|numeric',
            'carName' => 'nullable|string',
            'speed' => 'nullable|string',
            'gps' => 'nullable|string',
            'seatType' => 'nullable|string',
            'automatic' => 'nullable|string',
            'description' => 'nullable|string',
            'is_for_rent' => 'required|boolean',
            'is_for_sale' => 'required|boolean',

        ]);

        // Handle image upload
        if ($request->hasFile('img')) {
            $file = $request->file('img');
            $filename = Str::uuid() . '.' . $file->extension();
            $file->move(public_path('images'), $filename);
            $validatedData['img'] = $filename;
        }

        $car = Car::create($validatedData);
        return response()->json($car, 201);
    }

    // Update an existing car
    public function update(Request $request, $id)
    {
        $car = Car::find($id);
        if (!$car) {
            return response()->json(['message' => 'Car not found'], 404);
        }

        $validatedData = $request->validate([
            'brand' => 'required|string',
            'model' => 'required|string',
            'fuel_type' => 'required|string|in:gas,diesel,electric',
            'price' => 'required|numeric',
            'available' => 'required|boolean',
            'rating' => 'nullable|numeric',
            'carName' => 'nullable|string',
            'speed' => 'nullable|string',
            'gps' => 'nullable|string',
            'seatType' => 'nullable|string',
            'automatic' => 'nullable|string',
            'description' => 'nullable|string',
            'is_for_rent' => 'required|boolean',
            'is_for_sale' => 'required|boolean',
        ]);

        if ($request->hasFile('img')) {
            $file = $request->file('img');
            $filename = Str::uuid() . '.' . $file->extension();
            $file->move(public_path('images'), $filename);
            $validatedData['img'] = $filename;
        }

        $car->update($validatedData);
        return response()->json($car, 200);
    }

    // Delete a car
    public function destroy($id)
    {
        $car = Car::find($id);
        if (!$car) {
            return response()->json(['message' => 'Car not found'], 404);
        }

        $car->delete();
        return response()->json(['success' => true, 'message' => 'Car deleted successfully'], 200);
    }

    // Get a car by carName
    public function getByName($name, Request $request)
    {
        $mode = $request->query('mode');

        $query = Car::where('carName', urldecode($name));

        if ($mode) {
            if (!in_array($mode, ['rent', 'buy'])) {
                return response()->json(['message' => 'Invalid mode.'], 400);
            }

            if ($mode === 'rent') {
                $query->where('is_for_rent', true);
            } elseif ($mode === 'buy') {
                $query->where('is_for_sale', true);
            }
        }

        $car = $query->first();

        if (!$car) {
            return response()->json(['message' => 'Car not found.'], 404);
        }

        return response()->json($car);
    }


}
