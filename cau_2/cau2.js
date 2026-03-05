function roundGrading(score) {
    if (score < 48) {
        return score;
    }
    let soDu = score % 5;
    if (soDu >= 3) {
        return score + (5 - soDu);
    }
    return score;
}

document.writeln("84 điểm -> ", roundGrading(84) + " điểm" + "<br>");
document.writeln("77 điểm -> ", roundGrading(77) + " điểm"+ "<br>");
document.writeln("44 điểm -> ", roundGrading(44) + " điểm"+ "<br>");
document.writeln("48 điểm -> ", roundGrading(48) + " điểm");

