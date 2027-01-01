const statusElement = document.querySelector('#status');

async function showBackendStatus() {
  try {
    const response = await fetch('/api/health');

    if (!response.ok) {
      throw new Error(`Health request failed with status ${response.status}`);
    }

    const health = await response.json();
    statusElement.textContent =
      health.status === 'ok'
        ? `Connected to ${health.service}.`
        : 'The backend responded, but reports an unexpected status.';
  } catch {
    statusElement.textContent =
      'Backend unavailable. Start the backend server and refresh this page.';
  }
}

showBackendStatus();
