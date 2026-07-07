import { useState } from "react";
import { FaClipboardList, FaTimes } from "react-icons/fa";

function Get({ produtos }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-white h-60 w-80 flex flex-col items-center justify-between rounded-md border border-slate-400 hover:scale-105 duration-150">
        <div className="mt-8 flex flex-col items-center">
          <FaClipboardList className="text-blue-500 text-7xl mb-4" />
          <h1 className="font-bold text-xl pb-2">Listar produtos</h1>
          <p className="text-sm">Ver todos os produtos cadastrados</p>
        </div>

        <div className="w-full border-t bg-slate-100 border-slate-200 flex justify-center p-2">
          <button
            onClick={() => setIsOpen(true)}
            className=" bg-blue-600 tracking-wider text-white font-semi-bold w-[50%] p-1 rounded-md hover:scale-105 duration-150"
          >
            Ver lista
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-md p-4 relative  overflow-y-auto"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-2 text-red-500 text-2xl hover:scale-125 duration-150"
            >
              <FaTimes />
            </button>
            <table className="m-5">
              <thead>
                <tr className="bg-gray-200">
                  <th className="border p-2">ID</th>
                  <th className="border p-2">Nome</th>
                  <th className="border p-2">Preço</th>
                  <th className="border p-2">Quantidade</th>
                </tr>
              </thead>
              <tbody>
                {produtos.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-300">
                    <td className="border p-2">{p.id}</td>
                    <td className="border p-2">{p.nome}</td>
                    <td className="border p-2">
                      R$ {parseFloat(p.preco).toFixed(2)}
                    </td>
                    <td className="border p-2">{p.quantidade}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}

export default Get;
