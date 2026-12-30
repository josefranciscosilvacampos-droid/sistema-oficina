import { Head, useForm, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { useState } from 'react';

interface Cliente {
    id: number;
    nome: string;
    telefone: string;
    email?: string;
    cpf_cnpj?: string;
    endereco?: string;
}

export default function Index({ clientes }: { clientes: Cliente[] }) {
    const [clienteEditando, setClienteEditando] = useState<Cliente | null>(
        null,
    );

    const { data, setData, post, put, processing, reset, errors } = useForm({
        nome: '',
        telefone: '',
        email: '',
        cpf_cnpj: '',
        endereco: '',
    });

    function salvar(e: React.FormEvent) {
        e.preventDefault();

        post('/clientes', {
            onSuccess: () => reset(),
        });
    }

    function abrirEdicao(cliente: Cliente) {
        setClienteEditando(cliente);

        setData({
            nome: cliente.nome,
            telefone: cliente.telefone,
            email: cliente.email || '',
            cpf_cnpj: cliente.cpf_cnpj || '',
            endereco: cliente.endereco || '',
        });
    }

    function atualizar(e: React.FormEvent) {
        e.preventDefault();

        if (!clienteEditando) return;

        put(`/clientes/${clienteEditando.id}`, {
            onSuccess: () => {
                setClienteEditando(null);
                reset();
            },
        });
    }

    function excluir(cliente: Cliente) {
        const confirmado = window.confirm(
            `Deseja realmente excluir o cliente ${cliente.nome}?`,
        );

        if (confirmado) {
            router.delete(`/clientes/${cliente.id}`);
        }
    }

    function cancelarEdicao() {
        setClienteEditando(null);
        reset();
    }

    return (
        <AppLayout>
            <Head title="Clientes" />

            <div className="mx-auto max-w-6xl space-y-6 p-6">
                <h1 className="text-2xl font-bold">Cadastro de Clientes</h1>

                {/* FORMULÁRIO DE CADASTRO */}

                <form
                    onSubmit={salvar}
                    className="grid grid-cols-1 gap-4 rounded-lg border bg-white p-4 md:grid-cols-2 dark:bg-neutral-900"
                >
                    <h2 className="text-lg font-semibold md:col-span-2">
                        Novo Cliente
                    </h2>

                    <div>
                        <input
                            type="text"
                            placeholder="Nome completo *"
                            value={data.nome}
                            onChange={(e) => setData('nome', e.target.value)}
                            className="w-full rounded border p-2 dark:bg-neutral-800"
                        />
                        {errors.nome && (
                            <p className="text-sm text-red-500">
                                {errors.nome}
                            </p>
                        )}
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="Telefone / WhatsApp *"
                            value={data.telefone}
                            onChange={(e) =>
                                setData('telefone', e.target.value)
                            }
                            className="w-full rounded border p-2 dark:bg-neutral-800"
                        />
                        {errors.telefone && (
                            <p className="text-sm text-red-500">
                                {errors.telefone}
                            </p>
                        )}
                    </div>

                    <div>
                        <input
                            type="email"
                            placeholder="E-mail (opcional)"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded border p-2 dark:bg-neutral-800"
                        />
                        {errors.email && (
                            <p className="text-sm text-red-500">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <input
                            type="text"
                            placeholder="CPF ou CNPJ (opcional)"
                            value={data.cpf_cnpj}
                            onChange={(e) =>
                                setData('cpf_cnpj', e.target.value)
                            }
                            className="w-full rounded border p-2 dark:bg-neutral-800"
                        />
                        {errors.cpf_cnpj && (
                            <p className="text-sm text-red-500">
                                {errors.cpf_cnpj}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <textarea
                            placeholder="Endereço (opcional)"
                            value={data.endereco}
                            onChange={(e) =>
                                setData('endereco', e.target.value)
                            }
                            className="w-full rounded border p-2 dark:bg-neutral-800"
                            rows={2}
                        />
                        {errors.endereco && (
                            <p className="text-sm text-red-500">
                                {errors.endereco}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50 md:col-span-2"
                    >
                        {processing ? 'Salvando...' : 'Cadastrar Cliente'}
                    </button>
                </form>

                {/* TABELA DE CLIENTES */}

                <div className="overflow-x-auto rounded-lg border bg-white dark:bg-neutral-900">
                    <div className="border-b p-4">
                        <h2 className="text-lg font-semibold">
                            Clientes cadastrados ({clientes.length})
                        </h2>
                    </div>

                    <table className="w-full border-collapse text-left">
                        <thead className="bg-neutral-100 dark:bg-neutral-800">
                            <tr>
                                <th className="p-3">Nome</th>
                                <th className="p-3">Telefone</th>
                                <th className="p-3">CPF/CNPJ</th>
                                <th className="p-3 text-center">Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            {clientes.length > 0 ? (
                                clientes.map((cliente) => (
                                    <tr key={cliente.id} className="border-t">
                                        <td className="p-3">{cliente.nome}</td>
                                        <td className="p-3">
                                            {cliente.telefone}
                                        </td>
                                        <td className="p-3">
                                            {cliente.cpf_cnpj || '-'}
                                        </td>

                                        <td className="p-3">
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        abrirEdicao(cliente)
                                                    }
                                                    className="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700"
                                                >
                                                    Editar
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        excluir(cliente)
                                                    }
                                                    className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                                                >
                                                    Excluir
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan={4}
                                        className="p-6 text-center text-neutral-500"
                                    >
                                        Nenhum cliente cadastrado.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* MODAL DE EDIÇÃO */}

                {clienteEditando && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="w-full max-w-2xl space-y-4 rounded-xl bg-white p-6 shadow-xl dark:bg-neutral-900">
                            <h2 className="text-xl font-bold">
                                Editar Cliente
                            </h2>

                            <p className="text-sm text-neutral-500">
                                Atualize os dados de {clienteEditando.nome}.
                            </p>

                            <form onSubmit={atualizar} className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Nome completo *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.nome}
                                        onChange={(e) =>
                                            setData('nome', e.target.value)
                                        }
                                        className="w-full rounded border p-2 dark:bg-neutral-800"
                                    />
                                    {errors.nome && (
                                        <p className="text-sm text-red-500">
                                            {errors.nome}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Telefone *
                                    </label>
                                    <input
                                        type="text"
                                        value={data.telefone}
                                        onChange={(e) =>
                                            setData('telefone', e.target.value)
                                        }
                                        className="w-full rounded border p-2 dark:bg-neutral-800"
                                    />
                                    {errors.telefone && (
                                        <p className="text-sm text-red-500">
                                            {errors.telefone}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        E-mail
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) =>
                                            setData('email', e.target.value)
                                        }
                                        className="w-full rounded border p-2 dark:bg-neutral-800"
                                    />
                                    {errors.email && (
                                        <p className="text-sm text-red-500">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        CPF/CNPJ
                                    </label>
                                    <input
                                        type="text"
                                        value={data.cpf_cnpj}
                                        onChange={(e) =>
                                            setData('cpf_cnpj', e.target.value)
                                        }
                                        className="w-full rounded border p-2 dark:bg-neutral-800"
                                    />
                                    {errors.cpf_cnpj && (
                                        <p className="text-sm text-red-500">
                                            {errors.cpf_cnpj}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-medium">
                                        Endereço
                                    </label>
                                    <textarea
                                        value={data.endereco}
                                        onChange={(e) =>
                                            setData('endereco', e.target.value)
                                        }
                                        className="w-full rounded border p-2 dark:bg-neutral-800"
                                        rows={2}
                                    />
                                    {errors.endereco && (
                                        <p className="text-sm text-red-500">
                                            {errors.endereco}
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={cancelarEdicao}
                                        className="rounded border px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                    >
                                        Cancelar
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
                                    >
                                        {processing
                                            ? 'Atualizando...'
                                            : 'Salvar alterações'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
