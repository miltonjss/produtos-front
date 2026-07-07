import axios from "axios";
import { useState } from "react";
import { FaEdit, FaTimes } from "react-icons/fa";

function Update({ getProdutos, produtos }) {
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
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduto({
      ...produto,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const atualizado = {
        id: parseInt(produto.id),
        nome: produto.nome,
        preco: parseFloat(produto.preco),
        quantidade: parseInt(produto.quantidade),
      };

      await axios.put(`${baseUrl}/${parseInt(produto.id)}`, atualizado);

      getProdutos();

      setIsSuccess(true);
      setProduto({ id: "", nome: "", preco: "", quantidade: "" });
    } catch (error) {
      console.error("Erro ao atualizar o produto", error);
    }
  };

  return (
    <>
      <div className="bg-white h-60 w-80 flex flex-col items-center justify-between rounded-md border border-slate-400 hover:scale-105 duration-150">
        <div className="mt-8 flex flex-col items-center">
          <FaEdit className="text-amber-500 text-7xl mb-4" />
          <h1 className="font-bold text-xl pb-2">Atualizar produtos</h1>
          <p className="text-sm">Atualizar produtos cadastrados</p>
        </div>

        <div className="w-full border-t bg-slate-100 border-slate-200 flex justify-center p-2">
          <button
            onClick={() => setIsOpen(true)}
            className=" bg-amber-600 tracking-wider text-white font-semi-bold w-[50%] p-1 rounded-md hover:scale-105 duration-150"
          >
            Atualizar
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-md p-4 relative w-[25%]"
          >
            {!isSuccess ? (
              <form onSubmit={handleSubmit}>
                <label> Selecione o produto:</label>
                <select
                  onChange={handleSelect}
                  value={produto.id}
                  className="border rounded p-1 w-full mb-2"
                >
                  <option value="">-- Escolha --</option>
                  {produtos.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.nome}
                    </option>
                  ))}
                </select>
                <label htmlFor="id" className="">
                  {" "}
                  ID:{" "}
                </label>
                <input
                  type="text"
                  name="id"
                  value={produto.id}
                  onChange={handleChange}
                  readOnly
                  className="border rounded p-1 w-full mb-2"
                />
                <label htmlFor="nome" className="">
                  Nome:
                </label>
                <input
                  type="text"
                  name="nome"
                  value={produto.nome}
                  onChange={handleChange}
                  className="border rounded p-1 w-full mb-2"
                />

                <label htmlFor="preco" className="">
                  Preço:
                </label>
                <input
                  type="number"
                  name="preco"
                  step="0.01"
                  value={produto.preco}
                  onChange={handleChange}
                  className="border rounded p-1 w-full mb-2"
                />

                <label htmlFor="quantidade" className="">
                  Quantidade:
                </label>
                <input
                  type="number"
                  name="quantidade"
                  value={produto.quantidade}
                  onChange={handleChange}
                  className="border rounded p-1 w-full mb-2"
                />
                <div className="flex gap-4">
                  <button
                    type="submit"
                    className="bg-amber-600 p-2 rounded-md text-white font-bold hover:scale-105 duration-150"
                  >
                    Atualizar
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="bg-red-500 p-2 rounded-md text-white font-bold hover:scale-105 duration-150"
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center">
                <FaEdit className="text-amber-500 text-6xl mb-4" />
                <h2 className="text-xl font-bold mb-2">
                  Produto atualizado com sucesso!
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

export default Update;
