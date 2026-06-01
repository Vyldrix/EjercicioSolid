// EJERCICIO 2: SEGREGACIÓN DE INTERFACES (ISP)
interface GestorDocumentoWord {
    abrir(): void;
    editar(): void;
    guardar(): void;
}

class DocumentoWord implements GestorDocumentoWord {
    abrir() { console.log("Abriendo documento Word..."); }
    editar() { console.log("Editando texto..."); }
    guardar() { console.log("Guardando cambios en disco..."); }
}

interface GestorDocumentoPDF {
    abrir(): void;
    editar(): void;
    guardar(): void;
}

class DocumentoPDF implements GestorDocumentoPDF {
    abrir() { console.log("Abriendo documento PDF..."); }
    editar() { console.log("Editando contenido del PDF..."); }
    guardar() { console.log("Guardando cambios en el PDF..."); }
}

interface GestorDocumentoPDFprotegido {
    abrir(): void;
}

class DocumentoPDFProtegido implements GestorDocumentoPDFprotegido {
    abrir() { console.log("Abriendo PDF protegido..."); }
}

/*
// SOLUCIÓN CORRECTA: Interfaces ultra-específicas por acción (me la dio el chat)
// Interfaces ultra-específicas por acción
interface Abrible {
    abrir(): void;
}

interface Editable {
    editar(): void;
}

interface Guardable {
    guardar(): void;
}

// Ahora tus clases "componen" su comportamiento combinando interfaces

class DocumentoWord implements Abrible, Editable, Guardable {
    abrir() { console.log("Abriendo documento Word..."); }
    editar() { console.log("Editando texto..."); }
    guardar() { console.log("Guardando cambios en disco..."); }
}

// El PDF protegido SOLO implementa lo que sabe hacer
class DocumentoPDFProtegido implements Abrible {
    abrir() { console.log("Abriendo PDF protegido..."); }
}
*/