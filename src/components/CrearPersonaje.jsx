import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";
import { Navigate } from "react-router-dom";

export default class CrearPersonaje extends Component {
    cajaNombre = React.createRef();
    cajaImagen = React.createRef();
    cajaSerie = React.createRef();

    state = {
        series: [],
        status: false,
        idEscogido: -1
    };

    cargarSeries = () => {
        let request = "api/series";
        axios.get(Global.url + request).then(response => {
            this.setState({
                series: response.data,
            });
        });
    };

    crearPersonaje = event => {
        event.preventDefault();
        let idSerie = 0;
        let opciones = this.cajaSerie.current.options;
        for (var option of opciones) {
            if (option.selected === true) {
                idSerie = option.value;
            }
        }

        let request = "api/personajes";
        let personaje = {
            idPersonaje: 1,
            nombre: this.cajaNombre.current.value,
            imagen: this.cajaImagen.current.value,
            idSerie: parseInt(idSerie),
        };
        axios.post(Global.url + request, personaje).then(response => {
            this.setState({
                status: true,
                idEscogido: idSerie
            });
        });
    };

    componentDidMount = () => {
        this.cargarSeries();
    };

    render() {
        return (
            <div style={{ width: "80%", margin: "auto" }}>
                {this.state.status === true && <Navigate to={"/personajes/"+this.state.idEscogido} />}
                <h1>Nuevo Personaje</h1>
                <form onSubmit={this.crearPersonaje}>
                    <label className="form-label">Nombre:</label>
                    <input className="form-control" ref={this.cajaNombre} />
                    <label className="form-label">Imagen:</label>
                    <input className="form-control" ref={this.cajaImagen} />
                    <label className="form-label">Serie:</label>
                    <br />
                    <select className="form-select" ref={this.cajaSerie}>
                        {this.state.series &&
                            this.state.series.map((serie, index) => {
                                return (
                                    <option key={index} value={serie.idSerie}>
                                        {serie.nombre}
                                    </option>
                                );
                            })}
                    </select>
                    <hr />
                    <button className="btn btn-success" style={{ width: "100%" }}>
                        Crear Personaje
                    </button>
                </form>
            </div>
        );
    }
}
