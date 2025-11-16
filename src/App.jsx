import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState('all'); // filtr uchun state

  useEffect(() => {
    const fetchData = async () => {
      const jek = await fetch("https://fakestoreapi.com/products");
      const response = await jek.json();
      setData(response);
    };
    fetchData();
  }, []);

  // Filtrlangan mahsulotlar
  const filteredData = filter === 'all' ? data : data.filter((item) => item.category === filter)
      

  return (
    <div className='w-full h-full bg-[rgb(12,17,32)]'>
      <div className='w-[1597px] h-[919px] m-auto pt-[150px]'>
        <div className='w-full'>
          <div className='w-full flex items-start justify-evenly'>
            <button
              onClick={() => setFilter('all')}
              className='w-[150px] h-[50px] bg-[rgb(12,17,32)] rounded-[25px] border-[1px] border-white text-white hover:bg-slate-800 transition-all'
            >
              All
            </button>
            <button
              onClick={() => setFilter("women's clothing")}
              className='w-[150px] h-[50px] bg-[rgb(12,17,32)] rounded-[25px] border-[1px] border-white text-white hover:bg-slate-800 transition-all'
            >
              Women's Clothing
            </button>
            <button
              onClick={() => setFilter("men's clothing")}
              className='w-[150px] h-[50px] bg-[rgb(12,17,32)] rounded-[25px] border-[1px] border-white text-white hover:bg-slate-800 transition-all'
            >
              Men's Clothing
            </button>
            <button
              onClick={() => setFilter("electronics")}
              className='w-[150px] h-[50px] bg-[rgb(12,17,32)] rounded-[25px] border-[1px] border-white text-white hover:bg-slate-800 transition-all'
            >
              Electronics
            </button>
          </div>

          <div className=' w-[1450px] m-auto  grid grid-cols-3 gap-4 mt-6'>
            {filteredData.map(item => (
              <div key={item.id} className='w-[500px] p-[15px] bg-white text-black rounded'>
                <h1>{item.title}</h1>
                <p className='text-sm text-gray-700'>{item.category}</p>
                <p className='font-bold'>${item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
