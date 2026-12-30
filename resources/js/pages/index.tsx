import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';

interface Cliente {
    id: number;
    nome: string;
    telefone: string;
    email?: string;
    cpf_cnpj?: string;
}

export default function Index({ clientes }: { clientes: Cliente[] }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        nome: '',
        telefone: '',
        email: '',
        cpf_cnpj: '',
        endereco: '',
    });

    function salvar(e: React.FormEvent) {
        e.preventDefault();
        post('/clientes', { onSuccess: () => reset() });
    }

    return (
        <AppLayout>
            <Head title="Clientes" />
            <div className="mx-auto max-w-5xl space-y-6 p-6">
                <h1 className="text-2xl font-bold">Cadastro de Clientes</h1>

                <form
                    onSubmit={salvar}
                    className="grid grid-cols-1 gap-4 rounded-lg border bg-white p-4 md:grid-cols-2 dark:bg-neutral-900"
                >
                    <div>
                        <input
                            type="text"
                            placeholder="Nome completo *"
                            value={data.nome}
                            onChange={(e) => setData('nome', e.target.value)}
                            className="w-full rounded border p-2"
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
                            className="w-full rounded border p-2"
                        />
                        {errors.telefone && (
                            <p className="text-sm text-red-500">
                                {errors.telefone}
                            </p>
                        )}
                    </div>

                    <input
                        type="email"
                        placeholder="E-mail (opcional)"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full rounded border p-2"
                    />

                    <input
                        type="text"
                        placeholder="CPF ou CNPJ (opcional)"
                        value={data.cpf_cnpj}
                        onChange={(e) => setData('cpf_cnpj', e.target.value)}
                        className="w-full rounded border p-2"
                    />

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 md:col-span-2"
                    >
                        {processing ? 'Salvando...' : 'Cadastrar Cliente'}
                    </button>
                </form>

                <div className="overflow-hidden rounded-lg border bg-white dark:bg-neutral-900">
                    <table className="w-full border-collapse text-left">
                        <thead className="bg-neutral-100 dark:bg-neutral-800">
                            <tr>
                                <th className="p-3">Nome</th>
                                <th className="p-3">Telefone</th>
                                <th className="p-3">CPF/CNPJ</th>
                            </tr>
                        </thead>
                        <tbody>
                            {clientes.map((c) => (
                                <tr key={c.id} className="border-t">
                                    <td className="p-3">{c.nome}</td>
                                    <td className="p-3">{c.telefone}</td>
                                    <td className="p-3">{c.cpf_cnpj || '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
