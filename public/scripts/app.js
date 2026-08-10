
document.addEventListener('DOMContentLoaded', () => {
    const editButtons = document.querySelectorAll('.edit-btn');
    const pages = document.querySelectorAll('.container');
    const nextButtons = document.querySelectorAll('[id^="nextBtn"]');
    const prevButtons = document.querySelectorAll('[id^="prevBtn"]');
    const MAX_LINES = 10;
    let currentPage = 0;

    // Get URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const pageParam = urlParams.get('page');

    // If page parameter exists, show the corresponding page
    if (pageParam) {
        pages.forEach(page => page.classList.remove('active')); // Hide all pages first
        const targetPage = document.getElementById(`page${pageParam}`);
        if (targetPage) {
            targetPage.classList.add('active');
            currentPage = parseInt(pageParam) - 1; // Update current page index
        } else {
            document.getElementById('page1').classList.add('active');
            currentPage = 0;
        }
    } else {
        pages.forEach(page => page.classList.remove('active'));
        document.getElementById('page1').classList.add('active');
        currentPage = 0;
    }
    


    // Initialize page content from localStorage
    pages.forEach((page, index) => {
        const summaryDiv = page.querySelector('.summary, .Summary, .Summaryy');
        if (summaryDiv) {
            const savedContent = localStorage.getItem(`page_${index}_content`);
            if (savedContent) {
                summaryDiv.innerHTML = savedContent;
            }
        }
    });

    // Reflect Page 7 content on Page 8
    const syncPageContent = () => {
        const page8Summary = document.querySelector('#page8 .Summaryy p');
        const savedPage7Content = localStorage.getItem('page_6_content');
        if (page8Summary && savedPage7Content) {
            page8Summary.innerHTML = savedPage7Content;
        }
    };
    syncPageContent();

    editButtons.forEach((editButton) => {
        const page = editButton.closest('.container');
        const summaryDiv = page && page.querySelector('.summary, .Summary, .Summaryy');
        if (!summaryDiv) return;
        let editing = false;

        editButton.addEventListener('click', () => {
            editing = !editing;
            summaryDiv.contentEditable = editing;
            editButton.textContent = editing ? '💾 Save' : '✏️ Edit';

            if (!editing) {
                const pageIndex = Array.from(pages).indexOf(page);
                localStorage.setItem(`page_${pageIndex}_content`, summaryDiv.innerHTML);
                syncPageContent();
            }
        });
    });

    function switchPage(newPage) {
        if (newPage >= 0 && newPage < pages.length) {
            localStorage.setItem(`page_${currentPage}_content`, pages[currentPage].querySelector('.summary, .Summary, .Summaryy')?.innerHTML || "");
            pages[currentPage].classList.remove('active');
            currentPage = newPage;
            pages[currentPage].classList.add('active');
             // Update URL without reloading
             history.pushState(null, "", `?page=${currentPage + 1}`);

            const newSummaryDiv = pages[currentPage].querySelector('.summary, .Summary, .Summaryy');
            if (newSummaryDiv) {
                newSummaryDiv.innerHTML = localStorage.getItem(`page_${currentPage}_content`) || "";
            }
            if (newPage === 7) syncPageContent();
        }
    }

    nextButtons.forEach((button, index) => {
        button.addEventListener('click', async () => {
            const inputs = pages[currentPage].querySelectorAll('.lines input');
            const answers = Array.from(inputs).map(input => input.value.trim()).filter(val => val);

            if (answers.length > 0) {
                try {
                    const response = await fetch('http://localhost:5000/api/answers', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ questionId: index + 1, answer: answers.join(' ') }),
                    });
                    console.log('Answer Submitted:', await response.json());
                } catch (err) {
                    console.error('Error saving answers:', err);
                    alert('Failed to save answers.');
                    return;
                }
            }
            switchPage(currentPage + 1);
        });
    });

    prevButtons.forEach(button => {
        button.addEventListener('click', () => switchPage(currentPage - 1));
    });

    // Enter adds a new line, Backspace on an empty line removes it - scoped to
    // whichever page is currently active, via delegation, so it works on every
    // page's .lines inputs instead of only the one page that happened to carry
    // a hardcoded id="lines".
    document.addEventListener('keydown', (event) => {
        const input = event.target;
        if (!input.matches('.container.active .lines input')) return;
        const linesContainer = input.closest('.lines');

        if (event.key === 'Enter') {
            event.preventDefault();
            if (linesContainer.children.length < MAX_LINES) {
                const newInput = document.createElement('input');
                newInput.type = 'text';
                newInput.placeholder = 'Type here and press Enter...';
                linesContainer.appendChild(newInput);
                newInput.focus();
            } else {
                alert("You can't add more than 10 lines!");
            }
        }
        if (event.key === 'Backspace' && input.value === "" && linesContainer.children.length > 1) {
            input.remove();
        }
    });

    // Add keyboard navigation for next and previous buttons
    document.addEventListener("keydown", (event) => {
        const tag = document.activeElement?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (event.key === "ArrowLeft") { // Left arrow key for previous
            switchPage(currentPage - 1);
        } else if (event.key === "ArrowRight") { // Right arrow key for next
            switchPage(currentPage + 1);
        }
    });
});


//adddddd
