 let count = 0, session = 0;
    function change(n) {
      count = Math.max(0, count + n);
      if (n > 0) session++;
      document.getElementById('count').textContent = count;
      document.getElementById('session').textContent = session;
    }
    function reset() {
      count = 0;
      document.getElementById('count').textContent = count;
    }