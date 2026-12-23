// Reusable quiz component. No dependencies.
//
// Markup:
//   <div class="quiz">
//     <div class="q" data-correct="b">
//       <p class="prompt">Question text</p>
//       <button data-k="a">Option A</button>
//       <button data-k="b">Option B</button>
//       <p class="why">Shown after answering.</p>
//     </div>
//     <p class="score"></p>
//   </div>
//
// Include with: <script src="../assets/quiz.js" defer></script>

document.querySelectorAll('.quiz').forEach((quiz) => {
  const questions = [...quiz.querySelectorAll('.q')]
  const score = quiz.querySelector('.score')
  let right = 0
  let answered = 0

  questions.forEach((q) => {
    q.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (q.classList.contains('done')) return
        const correct = q.dataset.correct
        const hit = btn.dataset.k === correct
        btn.classList.add(hit ? 'right' : 'wrong')
        if (!hit) q.querySelector(`button[data-k="${correct}"]`).classList.add('right')
        q.querySelectorAll('button').forEach((b) => { b.disabled = true })
        q.classList.add('done')
        answered += 1
        if (hit) right += 1
        if (score) {
          score.textContent = answered === questions.length
            ? `${right} of ${questions.length} right. Reload the page to try again later.`
            : `${right} right so far.`
        }
      })
    })
  })
})
