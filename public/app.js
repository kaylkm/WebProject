const postsListEl = document.getElementById("postsList");
const statusEl = document.getElementById("status");

const postForm = document.getElementById("postForm");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");

const postIdInput = document.getElementById("postId");
const titleInput = document.getElementById("titleInput");
const descInput = document.getElementById("descInput");
const authorInput = document.getElementById("authorInput");

const refreshBtn = document.getElementById("refreshBtn");

const API = "/api/posts";

function showStatus(message) {
  if (!message) {
    statusEl.classList.add("hidden");
    statusEl.textContent = "";
    return;
  }
  statusEl.textContent = message;
  statusEl.classList.remove("hidden");
}

function resetForm() {
  postIdInput.value = "";
  titleInput.value = "";
  descInput.value = "";
  authorInput.value = "";

  formTitle.textContent = "Create a post";
  submitBtn.textContent = "Create";
  cancelEditBtn.classList.add("hidden");
}

function fillForm(post) {
  postIdInput.value = post.id;
  titleInput.value = post.title;
  descInput.value = post.description;
  authorInput.value = post.author;

  formTitle.textContent = "Edit a post";
  submitBtn.textContent = "Save changes";
  cancelEditBtn.classList.remove("hidden");

  titleInput.focus();
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return "";
  }
}

function createPostCard(post) {
  const div = document.createElement("div");
  div.className = "post";

  const created = formatDate(post.created_at);
  const updated = formatDate(post.updated_at);

  div.innerHTML = `
    <h3></h3>
    <div class="meta"></div>
    <p></p>
    <div class="row">
      <button class="btn primary edit-btn">Edit</button>
      <button class="btn danger delete-btn">Delete</button>
    </div>
  `;

  div.querySelector("h3").textContent = post.title;
  div.querySelector(".meta").textContent =
    `Author: ${post.author} • Created: ${created} • Updated: ${updated}`;
  div.querySelector("p").textContent = post.description;

  div.querySelector(".edit-btn").addEventListener("click", () => fillForm(post));
  div.querySelector(".delete-btn").addEventListener("click", () =>
    handleDelete(post.id, post.title)
  );

  return div;
}

async function loadPosts() {
  showStatus("Loading posts...");
  postsListEl.innerHTML = "";

  try {
    const res = await fetch(API);
    const data = await res.json();

    if (!Array.isArray(data) || !data.length) {
      showStatus("No posts yet. Create your first one!");
      return;
    }

    showStatus("");
    data.forEach(p => postsListEl.appendChild(createPostCard(p)));
  } catch {
    showStatus("Failed to load posts. Check server logs.");
  }
}

async function handleCreate(payload) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Create failed");
  }

  return res.json();
}

async function handleUpdate(id, payload) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || "Update failed");
  }

  return res.json();
}

async function handleDelete(id, title) {
  const ok = confirm(`Delete post "${title}"?`);
  if (!ok) return;

  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (!res.ok && res.status !== 204) throw new Error("Delete failed");

    if (postIdInput.value === String(id)) resetForm();
    await loadPosts();
  } catch {
    showStatus("Failed to delete post.");
  }
}

postForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    title: titleInput.value,
    description: descInput.value,
    author: authorInput.value
  };

  const id = postIdInput.value;

  try {
    if (!id) {
      await handleCreate(payload);
    } else {
      await handleUpdate(id, payload);
    }

    resetForm();
    await loadPosts();
  } catch (err) {
    showStatus(err.message);
  }
});

cancelEditBtn.addEventListener("click", () => resetForm());
refreshBtn.addEventListener("click", () => loadPosts());

resetForm();
loadPosts();
