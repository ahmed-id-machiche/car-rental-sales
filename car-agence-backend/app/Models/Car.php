<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Car extends Model
{
    use HasFactory;

    // Disable timestamps if you don't want Laravel to handle created_at and updated_at automatically
    public $timestamps = false;

    // Define which fields can be mass-assigned
    protected $fillable = [
        'id',
        'brand',
        'img',
        'model',
        'price',
        'available',
        'fuel_type',
        'rating',
        'carName',
        'speed',
        'gps',
        'seatType',
        'automatic',
        'description',
        'is_for_rent',
        'is_for_sale',
        'status'
    ];
}
