<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->string('img');
            $table->string('brand');
            $table->string('model');
            $table->string('fuel_type');
            $table->float('price', 10, 2);
            $table->boolean('available');
            $table->string('status')->default('available')->after('available');
            $table->float('rating', 3, 2)->default(0); // New field for rating
            $table->string('carName'); // New field for carName
            $table->string('speed'); // New field for speed
            $table->string('gps'); // New field for GPS
            $table->string('seatType'); // New field for seatType
            $table->string('automatic'); // New field for automatic
            $table->text('description'); // New field for description
            $table->boolean('is_for_rent')->default(true)->after('description');
            $table->boolean('is_for_sale')->default(false)->after('is_for_rent');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */

        public function down()
    {
        Schema::dropIfExists('cars');
    }



};
