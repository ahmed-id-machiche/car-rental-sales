<?php

namespace App\Models;
use App\Models\Car;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Sell extends Model
{
    use HasFactory;

    protected $table = 'sells';
    public $timestamps = false;

    protected $fillable = [
        'purchase_date',
        'price',
        'user_id',
        'car_id',
    ];

    public function car(){
        return $this->belongsTo(Car::class, 'car_id');
    }

    public function user(){
        return $this->belongsTo(User::class, 'user_id');
    }
}
