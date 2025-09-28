
document.addEventListener('DOMContentLoaded', () => {
    const editButtons = document.querySelectorAll('.edit-btn');
    const summaryDivs = document.querySelectorAll('.summary');
    const pages = document.querySelectorAll('.container');
    const nextButtons = document.querySelectorAll('[id^="nextBtn"]');
    const prevButtons = document.querySelectorAll('[id^="prevBtn"]');
    const linesContainer = document.getElementById('lines');
    const MAX_LINES = 10;
    let editableState = Array(summaryDivs.length).fill(false);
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
        const summaryDiv = page.querySelector('.summary');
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

    editButtons.forEach((editButton, index) => {
        editButton.addEventListener('click', () => {
            editableState[index] = !editableState[index];
            const summaryDiv = summaryDivs[index];
            summaryDiv.contentEditable = editableState[index];

            editButton.textContent = editableState[index] ? '💾 Save' : '✏️ Edit';
            
            if (!editableState[index]) {
                const editedContent = summaryDiv.innerHTML;
                localStorage.setItem(`page_${index}_content`, editedContent);
                if (index === 6) syncPageContent();
            }
        });
    });

    function switchPage(newPage) {
        if (newPage >= 0 && newPage < pages.length) {
            localStorage.setItem(`page_${currentPage}_content`, pages[currentPage].querySelector('.summary')?.innerHTML || "");
            pages[currentPage].classList.remove('active');
            currentPage = newPage;
            pages[currentPage].classList.add('active');
             // Update URL without reloading
             history.pushState(null, "", `?page=${currentPage + 1}`);

            const newSummaryDiv = pages[currentPage].querySelector('.summary');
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

    const addEnterEvent = (input) => {
        input.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                if (linesContainer.children.length < MAX_LINES) {
                    const newInput = document.createElement('input');
                    newInput.type = 'text';
                    newInput.placeholder = 'Type here and press Enter...';
                    addEnterEvent(newInput);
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
    };

    linesContainer.querySelectorAll('input').forEach(addEnterEvent);
    // Add keyboard navigation for next and previous buttons
    document.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") { // Left arrow key for previous
            switchPage(currentPage - 1);
        } else if (event.key === "ArrowRight") { // Right arrow key for next
            switchPage(currentPage + 1);
        }
    });
});


//adddddd
