// simple closure example

function f1() {
    var a = 50;
    document.write(a + "<br>");

    function f2() {
        var b = 30;

        // inner function using outer variable
        document.write(a + "<br>");
        document.write(b);
    }

    f2();
}

f1();