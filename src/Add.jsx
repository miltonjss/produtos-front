import axios from "axios";
import { useState } from "react";
import { FaPlus } from "react-icons/fa";

function Add({ getProdutos }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState({
    id: "",
    nome: "",
    preco: "",
    quantidade: "",
  });
  const baseUrl = "https://localhost:7206/api/v1/produtos";

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProdutoSelecionado({
      ...produtoSelecionado,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const novoProduto = {
        nome: produtoSelecionado.nome,
        preco: parseFloat(produtoSelecionado.preco),
        quantidade: parseInt(produtoSelecionado.quantidade),
      };

      const response = await axios.post(baseUrl, novoProduto);
      setProdutoSelecionado({ id: "", nome: "", preco: "", quantidade: "" });
      setIsSuccess(true);
      getProdutos();
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
      <div className="bg-white h-60 w-80 flex flex-col items-center justify-between rounded-md border border-slate-400 hover:scale-105 duration-150">
        <div className="mt-8 flex flex-col items-center">
          <FaPlus className="text-green-500 text-7xl mb-4" />
          <h1 className="font-bold text-xl pb-2">Adicionar produtos</h1>
          <p className="text-sm">Cadastrar produtos</p>
        </div>

        <div className="w-full border-t bg-slate-100 border-slate-200 flex justify-center p-2">
          <button
            onClick={() => setIsOpen(true)}
            className=" bg-green-600 tracking-wider text-white font-semi-bold w-[50%] p-1 rounded-md hover:scale-105 duration-150"
          >
            Adicionar
          </button>
        </div>
      </div>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 transition-opacity duration-300">
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-md p-4 w-[25%]"
          >
            {!isSuccess ? (
              <form onSubmit={handleSubmit}>
                <label htmlFor="nome" className="">
                  Nome:
                </label>
                <input
                  type="text"
                  name="nome"
                  onChange={handleChange}
                  placeholder="Digite o nome do produto"
                  className="border rounded  w-full p-1"
                />
                <label htmlFor="preco" className="">
                  Preço:
                </label>
                <input
                  type="number"
                  name="preco"
                  step="0.01"
                  onChange={handleChange}
                  placeholder="Digite o preço do produto"
                  className="border rounded  w-full p-1"
                />
                <label htmlFor="quantidade" className="">
                  Quantidade:
                </label>
                <input
                  type="number"
                  name="quantidade"
                  onChange={handleChange}
                  placeholder="Digite a quantidade do produto"
                  className="border rounded  w-full p-1"
                />

                <div className="mt-4 flex gap-4">
                  <button className="bg-green-500 p-2 rounded-md text-white font-bold hover:scale-105 duration-150">
                    + Adicionar
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="bg-red-500 p-2 rounded-md text-white font-bold hover:scale-105 duration-150 "
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center">
                <FaPlus className="text-green-500 text-7xl mb-4" />
                <h2 className="text-xl font-bold mb-2">
                  Produto adicionado com sucesso!
                </h2>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setIsOpen(false);
                  }}
                  className="bg-blue-600 p-2 rounded-md text-white font-bold hover:scale-105 duration-150"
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

export default Add;
