const inst = Vue.createApp({
    data() {
        return {
            personajes: [],
            categoriaSeleccionada: "Todos",
            // Agregamos esta variable para guardar el personaje que queremos ver a detalle
            seleccionado: null 
        }
    },
    computed: {
        personajesFiltrados() {
            if (this.categoriaSeleccionada === "Todos") {
                return this.personajes;
            }
            return this.personajes.filter(p => p.race === this.categoriaSeleccionada);
        }
    },
    methods: {
        cargarPersonajes() {
            axios.get("https://dragonball-api.com/api/characters?limit=10")
                .then(respuesta => {
                    this.personajes = respuesta.data.items;
                });
        },
        filtrarPorCategoria(categoria) {
            this.categoriaSeleccionada = categoria;
            // Al filtrar, también cerramos cualquier detalle abierto
            this.seleccionado = null; 
        },
        // Método para seleccionar el personaje
        verMas(personaje) {
            this.seleccionado = personaje;
        },
        // Método para volver a la lista completa
        volver() {
            this.seleccionado = null;
        }
    },
    created() {
        this.cargarPersonajes();
    }
});

const app = inst.mount("#app")
