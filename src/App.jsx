import "./index.css";
import Add from "./Add";
import Delete from "./Delete";
import Get from "./Get";
import Update from "./Update";
import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [produtos, setProdutos] = useState([]);
  const baseUrl = "https://localhost:7206/api/v1/produtos";

  const getProdutos = async () => {
    try {
      const response = await axios.get(baseUrl);
      setProdutos(response.data);
    } catch (error) {
      console.error("Erro ao buscar produtos", error);
    }
  };
  useEffect(() => {
    const fetchProdutos = async () => {
      await getProdutos();
    };
    fetchProdutos();
  }, []);

  return (
    <div className="h-screen w-screen flex justify-center bg-blue-50">
      <div className="">
        <h1 className="text-center font-bold text-slate-600 my-10 text-3xl">
          Gerenciamento de produtos
        </h1>
        <div className="grid grid-cols-2 gap-8">
          <Add getProdutos={getProdutos} />
          <Get produtos={produtos} />
          <Update getProdutos={getProdutos} produtos={produtos} />
          <Delete getProdutos={getProdutos} produtos={produtos} />
        </div>
      </div>
    </div>
  );
}

export default App;
