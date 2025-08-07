import { useState } from 'react'

import './App.css'
import { FaTrashAlt } from 'react-icons/fa'

function App() {
  const [data, setData] = useState(

    JSON.parse (localStorage.getItem("data"))
    ?
    JSON.parse(localStorage.getItem("data"))
    :[]
  )

  const [inputValue, setInputValue] = useState("")

  const addData = () => {
    const obj = {
      id: Math.floor(Math.random() * 99999999),
      title: inputValue,
      done: false
    }
    setData([...data, obj])
    setInputValue("")

    
  }

  localStorage.setItem("data" , JSON.stringify(data))

  const delDatas = (id) => {
    const filterData = data.filter((item) => {
      return item.id != id
    })
    setData(filterData)
  }

  const change = (id)=>{
    const dataFilter = data.map((item)=>{
      return item.id == id ? {...item, done: !item.done} : item
    })

    setData (dataFilter);
  }

    

  


  return (
    <>
      <header>
        <nav>
          <div className="container">
            <img src="./images/Logo.svg" alt="" />
          </div>
        </nav>
        <div className="hero">
          <div className="container">
            <div className="middle">
              <input value={inputValue} onInput={(e) => {
                setInputValue(e.target.value)
              }} className="task" placeholder="Adicione uma nova tarefa" type="text" />
              <button onClick={() => {
                addData()
              }} className="add">
                Criar
              </button>
            </div>

            <div className="inputs">
              <div className="label">
                <div className="left">
                  <h4>Tarefas criadas</h4>
                  <span className="amount">5</span>
                </div>

                <div className="right">
                  <h4  >Concluídas</h4>
                  <img src="./images/labelicon2.svg" alt="" />
                </div>
              </div>

              <div className="radios">

                {
                  data.map((item) => {
                    return <div className={item?.done == true ? "inp done" : "inp"}>
                      <input onInput={()=>{
                        change(item.id)
                      }} class="checkInput" id="" type="checkbox" checked={ item?.done} />
                      <label >{item.title}</label>
                      <FaTrashAlt onClick={() => {
                        console.log(item.id);

                        delDatas(item.id)
                      }} />
                    </div>

                  })
                }




              </div>


            </div>
          </div>
        </div>
      </header > </>
  )
}

export default App