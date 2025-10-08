const BASE_URL = "https://notes-api.dicoding.dev/v1";

function getAccessToken() {
  return localStorage.getItem("accessToken");
}

function putAccessToken(token) {
  localStorage.setItem("accessToken", token);
}

async function getUserLogged() {
  const response = await fetch(`${BASE_URL}/users/me`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });
  const responseJson = await response.json();
  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.data;
}

async function getActiveNotes() {
  const response = await fetch(`${BASE_URL}/notes`, {
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });
  const responseJson = await response.json();
  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.data;
}

async function deleteNote(id) {
  const response = await fetch(`${BASE_URL}/notes/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${getAccessToken()}`,
    },
  });
  const responseJson = await response.json();
  if (responseJson.status !== "success") {
    throw new Error(responseJson.message);
  }
  return responseJson.status;
}

export {
  getAccessToken,
  putAccessToken,
  getUserLogged,
  getActiveNotes,
  deleteNote,
};
