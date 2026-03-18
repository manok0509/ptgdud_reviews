import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState([])
  const [filterData, setFilterData] = useState([])
  const [selectedVal, setSelectedVal] = useState(() => {
    const saved = localStorage.getItem("selectedVal")
    return saved ? JSON.parse(saved) : "";
  })
  const [searchVal, setSearchVal] = useState(() => {
    const saved = localStorage.getItem("searchVal");
    return saved ? JSON.parse(saved) : "";
  });

  const url = "https://jsonplaceholder.typicode.com/posts"
  useEffect(() => {
    async function fetchData() {
      const res = await fetch(url);
      const jsonData = await res.json();
      setData(jsonData);

      if (searchVal) {
        const filtered = jsonData.filter(item => item.title.includes(searchVal));
        setFilterData(filtered);
      } else {
        setFilterData(jsonData);
      }

      if (selectedVal) {
        const filtered = jsonData.filter(item => item.title.includes(selectedVal));
        setFilterData(filtered);
      }
      else {
        setFilterData(jsonData)
      }
    }
    fetchData();
  }, []);



  useEffect(() => {
    localStorage.setItem("searchVal", JSON.stringify(searchVal))
    localStorage.setItem("selectedVal", JSON.stringify(selectedVal))
  }, [searchVal, selectedVal])

  function handleSearch(e) {
    setSearchVal(e.target.value)
    var filter = data.filter((item) => {
      return item.title.includes(e.target.value)
    })
    setFilterData(filter)
  }
  function handleSelect(e) {
    setSelectedVal(e.target.value)
    var filter = data.filter((item) => {
      return item.title.includes(e.target.value)
    })
    setFilterData(filter)


  }
  return (
    <>  <input type="text" value={searchVal} name="" id="" onChange={handleSearch} />
      <h3></h3>
      <select name="" id="" value={selectedVal} onChange={handleSelect}>
        <option value="">Select a title</option>
        {
          data.map((item) => {
            return <option key={item.id} value={item.title}>
              {item.title}
            </option>
          })
        }
      </select>
      {
        filterData.map((item) => {
          return <div key={item.id}>
            <h2>{item.title}</h2>
          </div>
        })
      }
    </>
  )
}

export default App
