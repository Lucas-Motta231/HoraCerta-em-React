export async function copiarTexto(texto) {
    if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(texto);
        return;
    }

    const area = document.createElement('textarea');
    area.value = texto;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const copiou = document.execCommand('copy');
    area.remove();
    if (!copiou) throw new Error('Cópia não suportada');
}

export function podeCompartilhar() {
    return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export function compartilharTexto(titulo, texto) {
    return navigator.share({ title: titulo, text: texto });
}

export function baixarArquivo(nome, conteudo, tipo) {
    const arquivo = new Blob([conteudo], { type: tipo });
    const url = URL.createObjectURL(arquivo);

    const link = document.createElement('a');
    link.href = url;
    link.download = nome;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
