import axios from "axios";
import { useState } from "react";
import { FaTimes, FaTrash } from "react-icons/fa";

function Delete({ getProdutos, produtos }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [produto, setProduto] = useState({
    id: "",
    nome: "",
    preco: "",
    quantidade: "",
  });

  const baseUrl = "https://localhost:7206/api/v1/produtos";

  const handleSelect = (e) => {
    const idSelecionado = e.target.value;
    const p = produtos.find((prod) => prod.id === parseInt(idSelecionado));
    if (p) {
      setProduto({
        id: p.id,
        nome: p.nome,
        preco: p.preco,
        quantidade: p.quantidade,
      });
    }
  };

  const handleDelete = async (e) => {
    e.preventDefault();
    try {
      await axios.delete(`${baseUrl}/${produto.id}`);
      getProdutos();
      setIsSuccess(true);
      setProduto({
        id: "",
        nome: "",
        preco: "",
        quantidade: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <div className="bg-white h-60 w-80 flex flex-col items-center justify-between rounded-md border border-slate-400 hover:scale-105 duration-150">
        <div className="mt-8 flex flex-col items-center">
          <FaTrash className="text-red-500 text-7xl mb-4" />
          <h1 className="font-bold text-xl pb-2">Apagar produtos</h1>
          <p className="text-sm">Apagar produtos cadastrados</p>
        </div>

        <div className="w-full border-t bg-slate-100 border-slate-200 flex justify-center p-2">
          <button
            onClick={() => setIsOpen(true)}
            className=" bg-red-600 tracking-wider text-white font-semi-bold w-[50%] p-1 rounded-md hover:scale-105 duration-150"
          >
            Apagar
          </button>
        </div>
      </div>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-md p-4 relative w-[25%]"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-red-500 text-2xl hover:scale-125 duration-150"
            >
              <FaTimes />
            </button>
            {!isSuccess ? (
              <form onSubmit={handleDelete}>
                <label htmlFor="" className="">
                  Selecione o produto:
                </label>
                <select
                  onChange={handleSelect}
                  value={produto.id}
                  className="border rounded p-1 w-full"
                >
                  <option>-- Escolha --</option>
                  {produtos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nome}
                    </option>
                  ))}
                </select>

                <label htmlFor="id" className="">
                  ID:
                </label>
                <input
                  type="text"
                  name="id"
                  value={produto.id}
                  readOnly
                  className="rounded border w-full p-1
              "
                />

                <label htmlFor="nome" className="">
                  Nome:
                </label>
                <input
                  type="text"
                  name="nome"
                  value={produto.nome}
                  className="rounded border w-full p-1
              "
                  readOnly
                />
                <label htmlFor="preco" className="">
                  Preço:
                </label>
                <input
                  type="number"
                  name="preco"
                  step="0.01"
                  value={produto.preco}
                  className="rounded border w-full p-1
              "
                  readOnly
                />
                <label htmlFor="quantidade" className="">
                  Quantidade:
                </label>
                <input
                  type="number"
                  value={produto.quantidade}
                  name="quantidade"
                  className="rounded border w-full p-1
              "
                  readOnly
                />
                <button
                  type="submit"
                  className=" bg-red-500 text-white font-bold p-2 rounded hover:scale-125 duration-150 mt-2"
                >
                  Apagar
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center">
                <FaTrash className="text-red-500 text-6xl mb-4" />
                <h2 className="text-xl font-bold mb-2">
                  Produto apagado com sucesso!
                </h2>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setIsOpen(false);
                  }}
                  className="bg-blue-600 p-2 rounded-md text-white font-bold"
                >
                  Fechar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default Delete;
