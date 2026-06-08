// Importás tus clases e interfaces desde tus archivos correspondientes
import { Interruptor, BombillaTradicional } from './El Interruptor Rígido';
import { DocumentoWord, DocumentoPDFProtegido } from './El Procesador de Documentos Rebelde';
import { ServicioPedido, Pedido } from './ElSistemaDeEnviosTodopoderoso';

describe('Validación de Principios SOLID', () => {

    // 1. TEST PARA: El Interruptor Rígido (DIP - Dependency Inversion Principle)
    describe('DIP - El Interruptor Rígido', () => {
        it('Debería cumplir con DIP al permitir inyectar un dispositivo Mock ficticio sin modificar el Interruptor', () => {
            // Creamos un mock que simula la interfaz DispositivoConectable
            const dispositivoMock = {
                encender: jest.fn(),
                apagar: jest.fn()
            };

            // Inyectamos el mock por constructor (DI)
            const interruptor = new Interruptor(dispositivoMock);

            // Probamos la acción "encender"
            interruptor.operar("encender");
            expect(dispositivoMock.encender).toHaveBeenCalledTimes(1);

            // Probamos la acción "apagar"
            interruptor.operar("apagar");
            expect(dispositivoMock.apagar).toHaveBeenCalledTimes(1);
        });
    });

    // 2. TEST PARA: El Procesador de Documentos Rebelde (ISP - Interface Segregation)
    describe('ISP - El Procesador de Documentos Rebelde', () => {
        it('Debería cumplir con ISP: El PDF Protegido NO debe estar obligado a implementar "editar" o "guardar"', () => {
            const pdfProtegido = new DocumentoPDFProtegido();

            // Verificamos que el método "abrir" exista y funcione
            expect(pdfProtegido.abrir).toBeDefined();
            
            // Verificamos estrictamente que NO posea métodos que fuercen comportamientos que no le corresponden
            expect((pdfProtegido as any).editar).toBeUndefined();
            expect((pdfProtegido as any).guardar).toBeUndefined();
        });

        it('Un documento completo como Word debe implementar todas sus capacidades segregadas', () => {
            const docWord = new DocumentoWord();
            
            expect(docWord.abrir).toBeDefined();
            expect(docWord.editar).toBeDefined();
            expect(docWord.guardar).toBeDefined();
        });
    });

    // 3. TEST PARA: El Sistema de Envíos Todopoderoso (SRP + OCP + DIP)
    describe('SRP & OCP - El Sistema de Envíos Todopoderoso', () => {
        it('El orquestador ServicioPedido debe coordinar las subtareas delegando responsabilidades a sus dependencias inyectadas', () => {
            // Creamos mocks independientes para cada responsabilidad (SRP)
            const calculadorEnvioMock = { calcular: jest.fn().mockReturnValue(15) };
            const procesadorPagoMock = { procesar: jest.fn() };
            const servicioNotificacionMock = { enviar: jest.fn() };

            // Instanciamos el orquestador inyectando los mocks
            const servicioPedido = new ServicioPedido(
                calculadorEnvioMock,
                procesadorPagoMock,
                servicioNotificacionMock
            );

            const miPedido = new Pedido("PED-100", 200);

            // Ejecutamos el flujo completo
            servicioPedido.procesarPedido(miPedido, "MetodoCualquiera", "TipoCualquiera");

            // 1. Validamos que se delegó el cálculo de envío correctamente
            expect(calculadorEnvioMock.calcular).toHaveBeenCalledWith("MetodoCualquiera");

            // 2. Validamos que el pago se procesó con el monto total sumado ($200 + $15 de envío)
            expect(procesadorPagoMock.procesar).toHaveBeenCalledWith(215, "TipoCualquiera");

            // 3. Validamos que se disparó la notificación con el ID correcto del pedido
            expect(servicioNotificacionMock.enviar).toHaveBeenCalledWith("PED-100");
        });
    });
});