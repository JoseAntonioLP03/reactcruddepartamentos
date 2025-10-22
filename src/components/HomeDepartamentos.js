import React, { Component } from 'react'
import loadingImage from './../assets/images/loading.jpg'
import Global from '../Global'
import axios from 'axios'
import { NavLink } from 'react-router-dom'

export default class HomeDepartamentos extends Component {
    url = Global.apiDepartamentos
    state= {
        status: false,
        departamentos: []
    }

    loadDepartamentos = () => {
        let request = "api/departamentos";
        axios.get(this.url + request).then(response => {
            console.log("Leyendo Departamentos")
            this.setState({
                status: true,
                departamentos: response.data
            })
        })
    }

    componentDidMount =() => {
        this.loadDepartamentos();
    }

    deleteDepartamento = (idDepartamento) => {
        let request = "api/departamentos/"+idDepartamento;
        axios.delete(this.url+request).then(response => {
            console.log("Delete");
            this.loadDepartamentos();
        })

    }

    render() {
        if (this.state.status == false){
            return(<img className='img-fluid w-100' src={loadingImage} alt='loading...'/>)
        }else{
            return (
                <div>
                    <h1>Home Departamentos</h1>
                    <table className='table table-striped table-hover table-bordered'>
                        <thead className='table-dark'>
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Localidad</th>
                                <th></th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                this.state.departamentos.map((dept,index)=>{
                                    return (<tr key={index}>
                                        <td>{dept.numero}</td>
                                        <td>{dept.nombre}</td>
                                        <td>{dept.localidad}</td>
                                        <td>
                                            <NavLink className="btn btn-outline-warning" 
                                            to={"/update/"+ dept.numero +"/"+ dept.nombre+"/"+ dept.localidad}>
                                                Update
                                            </NavLink>
                                        </td>
                                        <td>
                                            <button className='btn btn-outline-danger' onClick={() => this.deleteDepartamento(dept.numero)}>Eliminar</button>
                                        </td>
                                    </tr>)
                                })
                            }
                        </tbody>
                    </table>
                </div>
            )
        }
    }
}
