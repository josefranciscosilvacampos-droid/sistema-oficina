<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('clientes', function (Blueprint $table) {
            $table->string('nome');
            $table->string('telefone', 20);
            $table->string('email')->nullable();
            $table->string('cpf_cnpj', 20)->nullable()->unique();
            $table->text('endereco')->nullable();
        });
    }

    public function down(): void
    {
        Schema::table('clientes', function (Blueprint $table) {
            $table->dropUnique(['cpf_cnpj']);

            $table->dropColumn([
                'nome',
                'telefone',
                'email',
                'cpf_cnpj',
                'endereco',
            ]);
        });
    }
};
