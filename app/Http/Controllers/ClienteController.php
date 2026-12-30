<?php

namespace App\Http\Controllers;

use App\Models\Cliente;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ClienteController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('clientes/index', [
            'clientes' => Cliente::latest()->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $dados = $request->validate([
            'nome' => 'required|string|max:255',
            'telefone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'cpf_cnpj' => 'nullable|string|max:20|unique:clientes,cpf_cnpj',
            'endereco' => 'nullable|string',
        ]);

        Cliente::create($dados);

        return redirect()->back()->with('success', 'Cliente cadastrado com sucesso!');
    }

    public function update(Request $request, Cliente $cliente): RedirectResponse
    {
        $dados = $request->validate([
            'nome' => 'required|string|max:255',
            'telefone' => 'required|string|max:20',
            'email' => 'nullable|email|max:255',
            'cpf_cnpj' => [
                'nullable',
                'string',
                'max:20',
                Rule::unique('clientes', 'cpf_cnpj')->ignore($cliente->id),
            ],
            'endereco' => 'nullable|string',
        ]);

        $cliente->update($dados);

        return redirect()->back()->with('success', 'Cliente atualizado com sucesso!');
    }

    public function destroy(Cliente $cliente): RedirectResponse
    {
        if (
            $cliente->veiculos()->exists() ||
            $cliente->ordensServico()->exists()
        ) {
            return redirect()->back()->with(
                'error',
                'Este cliente possui veículos ou ordens de serviço vinculados e não pode ser excluído.'
            );
        }

        $cliente->delete();

        return redirect()->back()->with('success', 'Cliente excluído com sucesso!');
    }
}
