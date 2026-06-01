# Resolución de Ejercicios: Principios SOLID

---

## 🚀 Ejercicio 1: Refactor de `ServicioPedido` (SRP y OCP)

### 📝 Contexto y Problema Inicial
Originalmente, la clase `ServicioPedido` (u `OrderService`) centralizaba múltiples responsabilidades: calcular costos de envío, procesar pasarelas de pago y enviar notificaciones. Esto violaba el **Principio de Responsabilidad Única (SRP)** y hacía que el código fuera rígido ante nuevos cambios.

### 🛠️ Solución Adoptada y Justificación
Se decidió desacoplar las responsabilidades utilizando **Inyección de Dependencias** basada en **Interfaces**:

* **Abierto a la Extensión, Cerrado a la Modificación (OCP):** Diseñamos interfaces abstractas (como por ejemplo `ProcesadorPago` o `CalculadorEnvio`) que definen únicamente la firma del método (ej. `procesar()`, `calcular()`).
* **Clases Especializadas e Independientes:** A partir de estas interfaces, cada clase específica hereda e implementa su propia lógica. Por ejemplo, podemos tener clases independientes como `PagoPayPal` o`PagoMecadoPago`.
* **Resultado:** `ServicioPedido` ahora actúa únicamente como un orquestador de alto nivel. Si en el futuro se requiere agregar un nuevo método de pago o un nuevo proveedor de logística, no se modifica el servicio principal; simplemente se crea una nueva clase que implemente la interfaz correspondiente.

---

## 📄 Ejercicio 2: Gestión de Documentos (ISP y LSP)

### 📝 Contexto y Problema Inicial
Teníamos una interfaz genérica `DocumentHandler` que obligaba a clases como `DocumentoPDFProtegido` a implementar métodos que no soportaba (como `editar()` o `guardar()`), obligando a lanzar excepciones (`throw new Error`). Esto violaba gravemente el **Principio de Sustitución de Liskov (LSP)** y el **Principio de Segregación de Interfaces (ISP)**.

### 🔄 Debate de Soluciones y Elección Final

* **Alternativa A (Descartada):** Crear interfaces específicas por tipo de archivo y estado (ej. `GestorDocumentoWord`, `GestorDocumentoPDF`, `GestorDocumentoPDFProtegido`). 
  * *Razón del descarte:* Esta solución volvía el sistema extremadamente rígido y específico. Nos obligaba a crear una interfaz nueva por cada formato de archivo y por cada variante de seguridad que apareciera en el futuro.
* **Alternativa B (Adoptada - Solución Óptima):** Segregar las interfaces **por acciones granulares** (`Abrible`, `Editable`, `Guardable`).
  * *Justificación:* Al atomizar las interfaces por comportamiento en lugar de por formato de archivo, ganamos flexibilidad total a través de la **composición**:
    * Un `DocumentoWord` implementará las tres interfaces (`Abrible`, `Editable`, `Guardable`).
    * Un `DocumentoPDFProtegido` implementará únicamente la interfaz `Abrible`.
  * *Resultado:* Se cumple estrictamente con el **ISP** (las clases ya no dependen de métodos que no usan) y con el **LSP** (cualquier implementación de la interfaz puede sustituirse de forma segura sin romper el flujo del programa con errores inesperados).