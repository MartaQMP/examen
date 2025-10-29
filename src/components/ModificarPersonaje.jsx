import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";
import { Navigate } from "react-router-dom";

export default class ModificarPersonaje extends Component {
    cajaSerie = React.createRef();
    cajaPersonaje = React.createRef();

    state = {
        series: [],
        personajes: [],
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
    cargarPersonaje = () => {
        let request = "api/personajes";
        axios.get(Global.url + request).then(response => {
            this.setState({
                personajes: response.data,
            });
        });
    };

    modificarPersonaje = event => {
        event.preventDefault();
        let idSerie = 0;
        let idPersonaje = 0;
        let opciones = this.cajaSerie.current.options;
        for (var option of opciones) {
            if (option.selected === true) {
                idSerie = option.value;
                console.log(idSerie)
            }
        }
        let opcionesP = this.cajaPersonaje.current.options;
        for (var optionP of opcionesP) {
            if (optionP.selected === true) {
                idPersonaje = optionP.value;
                console.log(idPersonaje)
            }
        }
        let request = "api/personajes/"+idPersonaje+"/"+idSerie;
        axios.put(Global.url + request).then(response => {
            this.setState({
                status: true,
                idEscogido: idSerie,
            });
        });
    };

    componentDidMount = () => {
        this.cargarPersonaje();
        this.cargarSeries();
    };

    render() {
        return (
            <div style={{ width: "80%", margin: "auto" }}>
                {this.state.status === true && <Navigate to={"/personajes/"+this.state.idEscogido} />}
                <h1>Nuevo Personaje</h1>
                <form onSubmit={this.modificarPersonaje}>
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
                    <label className="form-label">Personaje:</label>
                    <br />
                    <select className="form-select" ref={this.cajaPersonaje}>
                        {this.state.personajes &&
                            this.state.personajes.map((personaje, index) => {
                                return (
                                    <option key={index} value={personaje.idPersonaje}>
                                        {personaje.nombre}
                                    </option>
                                );
                            })}
                    </select>
                    <hr />
                    <button className="btn btn-success" style={{ width: "100%" }}>
                        Modificar Personaje
                    </button>
                </form>
            </div>
        );
    }
}
