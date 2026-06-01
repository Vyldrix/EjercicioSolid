// EJERCICIO 1: RESPONSABILIDAD ÚNICA (SRP)
class Pedido {
    constructor(public id: string, public montoTotal: number) {}
}

// 1. MÓDULO DE ENVÍOS
interface CalculadorEnvio {
    calcular(metodoEnvio: string): number;
}

// Separamos las responsabilidades en clases dedicadas (Por si se debe calcular desde apis externas, o con lógica compleja)
class EnvioEstandar implements CalculadorEnvio {
    calcular(metodo: string): number {
        return 10; // Lógica simple fija
    }
}

class EnvioExpress implements CalculadorEnvio {
    calcular(metodo: string): number {
        // Lógica compleja: Llamar a una API externa, calcular distancia, etc.
        return 25; 
    }
}

// 2. MÓDULO DE PAGOS
interface ProcesadorPago {
    procesar(monto: number, tipoPago: string): void;
}

class PagoPaypal implements ProcesadorPago {
    procesar(monto: number, tipoPago: string): void {
            console.log(`Procesando pago de $${monto} vía PayPal...`);
    }
}

// nueva clase para MercadoPago
class PagoMercadoPago implements ProcesadorPago {
    procesar(monto: number, tipoPago: string): void {
        console.log(`Procesando pago de $${monto} vía MercadoPago...`);
    }
}

// 3. MÓDULO DE NOTIFICACIONES
interface ServicioNotificacion {
    enviar(pedidoId: string): void;
}

class NotificacionPorEmail implements ServicioNotificacion {
    enviar(pedidoId: string): void {
        console.log(`Email enviado: Su pedido ${pedidoId} ha sido procesado.`);
    }
}

// nueva clase para notificaciones por SMS
class NotificacionPorSMS implements ServicioNotificacion {
    enviar(pedidoId: string): void {
        console.log(`SMS enviado: Su pedido ${pedidoId} ha sido procesado.`);
    }
}

// 4. EL ORQUESTADOR (ServicioPedido)
class ServicioPedido {
    // Recibimos las herramientas que necesitamos por el constructor
    constructor(
        private calculadorEnvio: CalculadorEnvio,
        private procesadorPago: ProcesadorPago,
        private servicioNotificacion: ServicioNotificacion
    ) {}

    procesarPedido(pedido: Pedido, metodoEnvio: string, tipoPago: string) {
        // 1. Calcular envío
        const costoEnvio = this.calculadorEnvio.calcular(metodoEnvio);
        console.log(`Calculando envío para ${metodoEnvio}: $${costoEnvio}`);

        // 2. Procesar Pago
        const totalAPagar = pedido.montoTotal + costoEnvio;
        this.procesadorPago.procesar(totalAPagar, tipoPago);

        // 3. Enviar Notificación
        this.servicioNotificacion.enviar(pedido.id);
    }
}

// EJEMPLO DE USO
const pedido = new Pedido("12345", 100);
const servicioPedido = new ServicioPedido(new EnvioExpress(), new PagoPaypal(), new NotificacionPorEmail());