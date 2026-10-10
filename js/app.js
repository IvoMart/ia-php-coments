const API_URL = 'api/comments.php';

document.addEventListener('DOMContentLoaded', () => {
    loadComments();
    setupForm();
    setupReplies();
});

function setupForm() {
    const form = document.getElementById('commentForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const author = document.getElementById('author').value.trim();
        const content = document.getElementById('content').value.trim();
        
        if (!author || !content) {
            showMessage('Por favor completá todos los campos', 'error');
            return;
        }
        
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ author, content })
            });
            
            const data = await response.json();
            
            if (data.success) {
                document.getElementById('commentForm').reset();
                showMessage('Comentario publicado correctamente', 'success');
                loadComments();
            } else {
                showMessage(data.error || 'Error al publicar', 'error');
            }
        } catch (error) {
            showMessage('Error de conexión', 'error');
        }
    });
}

async function loadComments() {
    const container = document.getElementById('commentsContainer');
    
    try {
        const response = await fetch(API_URL, { cache: 'no-store' });
        const data = await response.json();
        
        if (!data.success) throw new Error(data.error || 'Error al cargar comentarios');
        if (data.comments.length > 0) {
            document.getElementById('commentCount').textContent = `(${data.comments.length})`;
            const roots = data.comments.filter(comment => comment.parent_id == null);
            container.innerHTML = roots.map(comment => `
                <div class="comment-card" data-id="${comment.id}">
                    <div class="comment-header">
                        <span class="comment-author">${escapeHtml(comment.author)}</span>
                        <span class="comment-date">${formatDate(comment.created_at)}</span>
                    </div>
                    <div class="comment-content">${escapeHtml(comment.content)}</div>
                    <button type="button" class="btn-reply" aria-expanded="false" aria-controls="reply-${Number(comment.id)}">Responder</button>
                    <form class="reply-form" id="reply-${Number(comment.id)}" data-parent-id="${Number(comment.id)}" hidden>
                        <div class="form-group">
                            <label for="reply-author-${Number(comment.id)}">Nombre:</label>
                            <input id="reply-author-${Number(comment.id)}" name="author" required maxlength="100" placeholder="Tu nombre">
                        </div>
                        <div class="form-group">
                            <label for="reply-content-${Number(comment.id)}">Respuesta:</label>
                            <textarea id="reply-content-${Number(comment.id)}" name="content" required maxlength="1000" rows="3" placeholder="Escribí tu respuesta..."></textarea>
                        </div>
                        <div class="reply-message" role="status" aria-live="polite"></div>
                        <button type="submit" class="btn-primary">Publicar respuesta</button>
                        <button type="button" class="btn-cancel">Cancelar</button>
                    </form>
                    <div class="replies">
                        ${data.comments.filter(reply => String(reply.parent_id) === String(comment.id)).reverse().map(reply => `
                            <div class="reply-card">
                                <div class="comment-header">
                                    <span class="comment-author">${escapeHtml(reply.author)}</span>
                                    <span class="comment-date">${formatDate(reply.created_at)}</span>
                                </div>
                                <div class="comment-content">${escapeHtml(reply.content)}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('');
        } else {
            document.getElementById('commentCount').textContent = '(0)';
            container.innerHTML = '<p class="empty-state">No hay comentarios todavía. ¡Sé el primero en comentar!</p>';
        }
    } catch (error) {
        container.innerHTML = '<p class="error-message">Error al cargar comentarios</p>';
    }
}

function setupReplies() {
    const container = document.getElementById('commentsContainer');
    container.addEventListener('click', (event) => {
        const button = event.target.closest('.btn-reply, .btn-cancel');
        if (!button) return;
        const card = button.closest('.comment-card');
        const form = card.querySelector('.reply-form');
        const toggle = card.querySelector('.btn-reply');
        form.hidden = button.classList.contains('btn-cancel') || !form.hidden;
        toggle.setAttribute('aria-expanded', String(!form.hidden));
        if (!form.hidden) form.elements.author.focus();
        else toggle.focus();
    });
    container.addEventListener('submit', async (event) => {
        const form = event.target.closest('.reply-form');
        if (!form) return;
        event.preventDefault();
        const message = form.querySelector('.reply-message');
        const author = form.elements.author.value.trim();
        const content = form.elements.content.value.trim();
        if (!author || !content) {
            message.textContent = 'Por favor completá todos los campos';
            return;
        }
        const submit = form.querySelector('[type="submit"]');
        submit.disabled = true;
        message.textContent = '';
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ author, content, parent_id: Number(form.dataset.parentId) })
            });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.error || 'Error al publicar respuesta');
            await loadComments();
            showMessage('Respuesta publicada correctamente', 'success');
        } catch (error) {
            message.textContent = error.message || 'Error de conexión';
        } finally {
            submit.disabled = false;
        }
    });
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showMessage(text, type) {
    const existing = document.querySelector('.error-message, .success-message');
    if (existing) existing.remove();
    
    const msg = document.createElement('div');
    msg.className = type === 'error' ? 'error-message' : 'success-message';
    msg.textContent = text;
    
    const form = document.querySelector('.comment-form');
    form.insertBefore(msg, form.firstChild);
    
    setTimeout(() => msg.remove(), 3000);
}
