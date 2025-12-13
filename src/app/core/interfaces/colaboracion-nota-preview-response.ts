export interface ColaboracionNotaPreviewResponse {
    idColaboracion: number;
    idNota: number;
    idUsuario: number;
    rol: string;

    titulo: string;
    preview: string;
    fechaModificacion: Date;
}
