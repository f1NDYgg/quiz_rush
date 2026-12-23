const GAME_DATA = {
  "settings": {
    "secondsPerQuestion": 20,
    "pointsPerCorrectAnswer": 10,
    "maxPlayers": 4
  },

  "subjects": [
    {
      "id": "html",
      "questions": [
        {"question": "Which tag creates a hyperlink?", "answers": ["<a>", "<link>", "<href>", "<nav>"], "correct": 0, "explanation": "<a> creates a link, and its href attribute holds the address."},
        {"question": "Which tag defines the main, top-level heading of a page?", "answers": ["<head>", "<h1>", "<header>", "<h6>"], "correct": 1, "explanation": "<h1> is the main heading of a page. Use one per page."},
        {"question": "Which attribute gives an image alternative text?", "answers": ["title", "src", "alt", "caption"], "correct": 2, "explanation": "alt gives an image a text description, used when the image cannot be seen or loaded."},
        {"question": "Which tag creates an unordered (bullet) list?", "answers": ["<ol>", "<li>", "<dl>", "<ul>"], "correct": 3, "explanation": "<ul> is an unordered (bullet) list. <ol> is the numbered one."},
        {"question": "What does HTML stand for?", "answers": ["HyperText Markup Language", "High Tech Modern Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"], "correct": 0, "explanation": "HTML stands for HyperText Markup Language. It describes the structure of a page."},
        {"question": "Which tag defines a row in a table?", "answers": ["<td>", "<tr>", "<th>", "<row>"], "correct": 1, "explanation": "<tr> is a table row. <td> is a data cell and <th> a header cell inside it."},
        {"question": "Which of these elements is block-level by default?", "answers": ["<span>", "<a>", "<div>", "<strong>"], "correct": 2, "explanation": "A <div> is block-level: it starts on a new line and takes the full width. <span>, <a> and <strong> are inline."},
        {"question": "Which input type creates a checkbox?", "answers": ["type=\"check\"", "type=\"tick\"", "type=\"option\"", "type=\"checkbox\""], "correct": 3, "explanation": "type=checkbox makes a tick box. Radio buttons use type=radio."},
        {"question": "Which tag links an external CSS file to a page?", "answers": ["<link>", "<style>", "<script>", "<css>"], "correct": 0, "explanation": "<link> in the head connects an external stylesheet. <style> holds CSS written inside the page."},
        {"question": "Which tag contains all the visible content of a page?", "answers": ["<head>", "<body>", "<title>", "<meta>"], "correct": 1, "explanation": "<body> holds everything the visitor sees. <head> holds information about the page."},
        {"question": "Which tag creates a line break?", "answers": ["<lb>", "<hr>", "<br>", "<break>"], "correct": 2, "explanation": "<br> inserts a line break. <hr> draws a horizontal line."},
        {"question": "Which attribute makes a form field required?", "answers": ["mandatory", "needed", "validate", "required"], "correct": 3, "explanation": "The required attribute stops the form from being sent while that field is empty."},
        {"question": "Which tag sets the title shown in the browser tab?", "answers": ["<title>", "<header>", "<meta>", "<head>"], "correct": 0, "explanation": "<title> sets the text shown in the browser tab."},
        {"question": "Which tag creates a clickable button?", "answers": ["<click>", "<button>", "<submit>", "<press>"], "correct": 1, "explanation": "<button> creates a clickable button."},
        {"question": "Which attribute sets the destination of a link?", "answers": ["src", "url", "href", "link"], "correct": 2, "explanation": "href holds the destination of a link. src is used for images and scripts."},
        {"question": "Which semantic tag represents the footer of a page?", "answers": ["<bottom>", "<foot>", "<end>", "<footer>"], "correct": 3, "explanation": "<footer> is the semantic tag for the bottom part of a page or section."},
        {"question": "How does an HTML5 document start?", "answers": ["<!DOCTYPE html>", "<html5>", "<!HTML>", "<doctype=html5>"], "correct": 0, "explanation": "<!DOCTYPE html> tells the browser to use modern HTML5 rules."},
        {"question": "Which tag defines a table header cell?", "answers": ["<tr>", "<th>", "<td>", "<caption>"], "correct": 1, "explanation": "<th> is a header cell (bold and centred by default). <td> is a normal cell."},
        {"question": "What is the <label> tag used for?", "answers": ["Adding colour to text", "Creating a link", "Naming a form field", "Embedding an image"], "correct": 2, "explanation": "<label> names a form field, and clicking the label text focuses the field."},
        {"question": "Which attribute gives an element a unique identifier?", "answers": ["class", "name", "key", "id"], "correct": 3, "explanation": "id must be unique on a page. CSS and JavaScript use it to find one exact element."}
      ]
    },

    {
      "id": "css",
      "questions": [
        {"question": "Which property changes the text colour?", "answers": ["color", "font-color", "text-color", "foreground"], "correct": 0, "explanation": "color sets the text colour. background-color sets the background."},
        {"question": "Which property sets the background colour?", "answers": ["bgcolor", "background-color", "color-background", "fill"], "correct": 1, "explanation": "background-color sets the background colour. bgcolor is an old HTML attribute, not CSS."},
        {"question": "Which symbol selects an element by its id?", "answers": [".", "*", "#", "&"], "correct": 2, "explanation": "# selects an element by its id, for example #score."},
        {"question": "Which symbol selects elements by class?", "answers": ["#", ":", "@", "."], "correct": 3, "explanation": ". selects elements by class, for example .answer."},
        {"question": "Which property adds space inside an element, between content and border?", "answers": ["padding", "margin", "gap", "outline"], "correct": 0, "explanation": "padding is the space inside an element, between the content and the border."},
        {"question": "Which property adds space outside an element's border?", "answers": ["padding", "margin", "border-spacing", "outline"], "correct": 1, "explanation": "margin is the space outside the border, between this element and its neighbours."},
        {"question": "Which declaration turns an element into a flex container?", "answers": ["flex: container", "layout: flex", "display: flex", "position: flex"], "correct": 2, "explanation": "display: flex makes the element a flex container, so its children line up in a row or column."},
        {"question": "Which property sets the size of text?", "answers": ["text-size", "font-style", "size", "font-size"], "correct": 3, "explanation": "font-size sets the size of the text."},
        {"question": "Which pseudo-class styles an element while the mouse is over it?", "answers": [":hover", ":active", ":focus", ":over"], "correct": 0, "explanation": ":hover applies while the mouse pointer is over the element."},
        {"question": "Which property rounds the corners of an element?", "answers": ["corner-radius", "border-radius", "round-corners", "border-round"], "correct": 1, "explanation": "border-radius rounds the corners. A big value makes pill shapes."},
        {"question": "In the box model, which layer sits directly around the content?", "answers": ["margin", "border", "padding", "outline"], "correct": 2, "explanation": "From the inside out: content, padding, border, margin. Padding sits right around the content."},
        {"question": "Which property aligns text horizontally?", "answers": ["align-text", "font-align", "text-position", "text-align"], "correct": 3, "explanation": "text-align aligns text horizontally: left, center, right or justify."},
        {"question": "Which unit is relative to the width of the viewport?", "answers": ["vw", "em", "px", "pt"], "correct": 0, "explanation": "vw is 1% of the viewport width, so it scales with the browser window."},
        {"question": "Which property controls which overlapping element appears on top?", "answers": ["order", "z-index", "layer", "stack"], "correct": 1, "explanation": "z-index decides which overlapping element is on top. Higher numbers win."},
        {"question": "Which declaration removes an element from the layout completely?", "answers": ["visibility: hidden", "opacity: 0", "display: none", "hidden: true"], "correct": 2, "explanation": "display: none removes the element from the layout. visibility: hidden keeps its space."},
        {"question": "Which property sets the space between flex or grid items?", "answers": ["spacing", "margin-gap", "space-between", "gap"], "correct": 3, "explanation": "gap sets the space between items in flex and grid layouts."},
        {"question": "Which CSS layout system is built for rows and columns together?", "answers": ["Grid", "Float", "Inline-block", "Position"], "correct": 0, "explanation": "Grid places items in rows and columns at the same time. Flexbox works in one direction."},
        {"question": "How do you write a comment in CSS?", "answers": ["// comment", "/* comment */", "<!-- comment -->", "# comment"], "correct": 1, "explanation": "A CSS comment is written between /* and */."},
        {"question": "Which property makes text bold?", "answers": ["font-bold", "text-weight", "font-weight", "bold"], "correct": 2, "explanation": "font-weight controls how bold the text is, for example 400 is normal and 700 is bold."},
        {"question": "Which selector targets every <p> inside a <div>?", "answers": ["div + p", "div.p", "div, p", "div p"], "correct": 3, "explanation": "div p is a descendant selector: every p anywhere inside a div."}
      ]
    },

    {
      "id": "js",
      "questions": [
        {"question": "Which keyword declares a variable that cannot be reassigned?", "answers": ["var", "let", "const", "static"], "correct": 2, "explanation": "const declares a variable that cannot be reassigned. let can be changed later."},
        {"question": "How do you print a message to the browser console?", "answers": ["print(\"Hi\")", "echo \"Hi\"", "System.out.println(\"Hi\")", "console.log(\"Hi\")"], "correct": 3, "explanation": "console.log prints a message to the browser console (open it with F12)."},
        {"question": "Which method adds an item to the end of an array?", "answers": ["push", "pop", "shift", "unshift"], "correct": 0, "explanation": "push adds an item to the end of an array. pop removes the last one."},
        {"question": "What does the === operator compare?", "answers": ["Value only", "Value and type", "Type only", "Memory address only"], "correct": 1, "explanation": "=== compares value and type, so 5 === '5' is false. == converts the types first."},
        {"question": "Which method attaches a click handler to an element?", "answers": ["appendChild", "querySelector", "addEventListener", "setTimeout"], "correct": 2, "explanation": "addEventListener runs a function when an event, such as a click, happens."},
        {"question": "What does typeof 42 return?", "answers": ["\"integer\"", "\"float\"", "\"digit\"", "\"number\""], "correct": 3, "explanation": "typeof 42 is the text 'number'. JavaScript has one number type for whole and decimal numbers."},
        {"question": "Which loop is typically used when you know how many times to repeat?", "answers": ["for", "while", "if", "switch"], "correct": 0, "explanation": "A for loop fits when you know how many times to repeat. while fits when you do not."},
        {"question": "Which call selects the element with the id \"box\"?", "answers": ["document.getElement(\"box\")", "document.getElementById(\"box\")", "document.selectId(\"box\")", "document.find(\"#box\")"], "correct": 1, "explanation": "document.getElementById('box') finds the element with that id."},
        {"question": "What does array.length return?", "answers": ["The last item", "The index of the first item", "The number of items", "The size in bytes"], "correct": 2, "explanation": "array.length is the number of items. The last index is length - 1."},
        {"question": "Which operator is the logical AND?", "answers": ["||", "!", "&", "&&"], "correct": 3, "explanation": "&& is logical AND: both sides must be true. || is OR."},
        {"question": "Which function turns a JSON string into an object?", "answers": ["JSON.parse", "JSON.stringify", "JSON.object", "JSON.convert"], "correct": 0, "explanation": "JSON.parse turns JSON text into an object. JSON.stringify does the opposite."},
        {"question": "What does 5 + \"5\" produce in JavaScript?", "answers": ["10", "\"55\"", "\"10\"", "NaN"], "correct": 1, "explanation": "With a text, + joins: 5 + '5' gives '55'. Two numbers would be added."},
        {"question": "Which method removes the last item of an array?", "answers": ["push", "shift", "pop", "unshift"], "correct": 2, "explanation": "pop removes and returns the last item. shift removes the first one."},
        {"question": "Which arrow function returns x multiplied by 2?", "answers": ["x -> x * 2", "x = x * 2", "fn x: x * 2", "x => x * 2"], "correct": 3, "explanation": "x => x * 2 is an arrow function: x goes in, x times 2 comes out."},
        {"question": "Which event fires when an element is clicked?", "answers": ["click", "press", "tap", "select"], "correct": 0, "explanation": "The click event fires when an element is clicked."},
        {"question": "What does document.querySelector(\".card\") return?", "answers": ["All elements with class card", "The first element with class card", "The element with id card", "The text \"card\""], "correct": 1, "explanation": "querySelector returns only the first match. querySelectorAll returns all of them."},
        {"question": "Which string method returns the text in capital letters?", "answers": ["upperCase()", "toUpper()", "toUpperCase()", "capitalize()"], "correct": 2, "explanation": "toUpperCase() returns the text in capital letters. JavaScript has no capitalize() method."},
        {"question": "What does Math.max(3, 9, 5) return?", "answers": ["3", "5", "17", "9"], "correct": 3, "explanation": "Math.max returns the largest of its arguments, so here it is 9."},
        {"question": "Which statement stops a loop immediately?", "answers": ["break", "continue", "stop", "exit"], "correct": 0, "explanation": "break leaves the loop at once. continue only skips to the next round."},
        {"question": "What does setInterval(fn, 1000) do?", "answers": ["Runs fn once after 1000 seconds", "Runs fn every 1000 milliseconds", "Runs fn 1000 times", "Pauses for 1000 milliseconds"], "correct": 1, "explanation": "setInterval(fn, 1000) runs fn again and again, every 1000 ms. setTimeout runs it once."}
      ]
    },

    {
      "id": "mixed",
      "mixOf": ["html", "css", "js"]
    }
  ]
};
