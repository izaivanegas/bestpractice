const posts = [
  {
    id: 1,
    tag: 'Tecnología',
    title: 'Mi primer artículo',
    body: 'Este es el contenido completo del primer artículo. Puedes escribir aquí sobre cualquier tema que te apasione: tecnología, viajes, libros, música... El blog es tu espacio de expresión personal.',
  },
  {
    id: 2,
    tag: 'Diseño',
    title: 'Aprendiendo CSS Grid',
    body: 'CSS Grid permite dividir una página en filas y columnas de manera muy sencilla. Con propiedades como grid-template-columns y grid-template-rows puedes construir layouts complejos con pocas líneas de código.',
  },
  {
    id: 3,
    tag: 'Git',
    title: 'Cómo usar Git en tu día a día',
    body: 'Los comandos más importantes: git init para iniciar un repo, git add para preparar cambios, git commit para guardarlos, git push para subirlos al remoto y git pull para traer los cambios más recientes.',
  },
];

function openPost(id) {
  const post = posts.find((p) => p.id === id);
  if (!post) return;

  document.getElementById('modalTag').textContent = post.tag;
  document.getElementById('modalTitle').textContent = post.title;
  document.getElementById('modalBody').textContent = post.body;
  document.getElementById('modalOverlay').classList.add('active');
}

function closePost() {
  document.getElementById('modalOverlay').classList.remove('active');
}

// Cerrar modal al hacer clic fuera
document.getElementById('modalOverlay').addEventListener('click', function (e) {
  if (e.target === this) closePost();
});

// Cerrar modal con Escape
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closePost();
});
