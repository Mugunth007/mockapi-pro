document.addEventListener('DOMContentLoaded', () => {
  const runBtn = document.getElementById('runScriptBtn');
  const outputDiv = document.getElementById('demoOutput');

  runBtn.addEventListener('click', async () => {
    runBtn.textContent = 'Fetching...';
    runBtn.disabled = true;
    outputDiv.classList.remove('hidden');
    outputDiv.textContent = '// Sending request...';

    try {
      // Mock network delay for effect
      await new Promise(r => setTimeout(r, 600));

      const response = await fetch('/api/users');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const rawData = await response.json();
      
      // Let's just show the first item to keep it clean in the demo window
      const displayData = rawData.length > 0 ? {
        message: `Found ${rawData.length} users. Here is the first one:`,
        firstUser: rawData[0]
      } : { message: 'Database connected but no users found yet. Did you run the seed script?' };

      outputDiv.innerHTML = syntaxHighlight(JSON.stringify(displayData, null, 2));

    } catch (error) {
      outputDiv.innerHTML = `<span style="color: #ef4444;">Error fetching data. Is the backend fully running and seeded?</span>\n${error.message}`;
    } finally {
      runBtn.textContent = 'Run Script';
      runBtn.disabled = false;
    }
  });

  // Simple JSON Syntax Highlighter
  function syntaxHighlight(json) {
    json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
      let cls = 'number';
      if (/^"/.test(match)) {
        if (/:$/.test(match)) {
          cls = 'key';
          // Remove quotes from key display for cleaner look
          match = match.replace(/"/g, '');
        } else {
          cls = 'string';
        }
      } else if (/true|false/.test(match)) {
        cls = 'boolean';
      } else if (/null/.test(match)) {
        cls = 'null';
      }
      
      // Add CSS styles inline for the snippet
      let color = '#e2e8f0';
      if (cls === 'key') color = '#60a5fa'; // blue
      if (cls === 'string') color = '#a78bfa'; // purple
      if (cls === 'number' || cls === 'boolean') color = '#34d399'; // green

      return `<span style="color: ${color};">${match}</span>`;
    });
  }
});
