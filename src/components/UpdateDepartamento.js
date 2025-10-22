import React, { Component } from 'react'
import { Navigate } from 'react-router-dom';
import Global from '../Global';
import axios from 'axios';

export default class UpdateDepartamento extends Component {
    url = Global.apiDepartamentos
    cajaId = React.createRef();
    cajaNombre = React.createRef();
    cajaLocalidad = React.createRef();

    UpdateDepartamento = (event) => {
        event.preventDefault();
        let request = "api/departamentos";
        let departamento = {
            numero: parseInt(this.cajaId.current.value),
            nombre: this.cajaNombre.current.value,
            localidad: this.cajaLocalidad.current.value
        }
        axios.put(this.url+request,departamento).then(response =>{
            console.log("Actualizado")
            this.setState({
                status:true
            })
        })

    }

    state = {
        status: false
    }


    render() {
        return (
        <div>
            {
                this.state.status == true && 
                <Navigate to="/"/>
            }
            <h1>Update Departamentos</h1>
            <form>
                <label>Id Departamento: </label>
                <input type='text' ref={this.cajaId} className='form-control' disabled defaultValue={this.props.id}/>
                <label>Nombre: </label>
                <input type='text' ref={this.cajaNombre} className='form-control'defaultValue={this.props.nombre}/>
                <label>Localidad: </label>
                <input type='text' ref={this.cajaLocalidad} className='form-control'defaultValue={this.props.localidad}/>
                <br></br>
                <button className='btn btn-outline-warning' onClick={this.UpdateDepartamento}>
                    Actualizar Departamento
                </button>
            </form>
        </div>
        )
    }
}
