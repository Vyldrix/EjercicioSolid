export interface DispositivoConectable {
    encender(): void;
    apagar(): void;
}


export class BombillaTradicional implements DispositivoConectable {
    encender() { 
        console.log("Bombilla tradicional encendida... consumiendo mucha energía."); 
    }
    apagar() { 
        console.log("Bombilla tradicional apagada."); 
    }
}

export class Ventilador implements DispositivoConectable {
    encender() { 
        console.log("Ventilador encendido... refrescando el ambiente."); 
    }
    apagar() { 
        console.log("Ventilador apagado."); 
    }
}

// 3. El Interruptor (Switch) ahora DEPENDE de la abstracción e INYECTA la dependencia
export class Interruptor {
    // Dependemos de la interfaz, no de algo concreto
    private dispositivo: DispositivoConectable;

    // Inyección de Dependencias por Constructor
    constructor(dispositivo: DispositivoConectable) {
        this.dispositivo = dispositivo; 
    }

    operar(accion: string) {
        if (accion === "encender") {
            this.dispositivo.encender();
        } else {
            this.dispositivo.apagar();
        }
    }
}