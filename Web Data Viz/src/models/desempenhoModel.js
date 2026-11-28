var database = require("../database/config");

function salvar(fkUsuario, acertos, erros, pontuacao) {
    var instrucaoSql = `
        INSERT INTO quiz (fkUsuario, acertos, erros, pontuacao)
        VALUES (${fkUsuario}, ${acertos}, ${erros}, ${pontuacao});
    `;
    return database.executar(instrucaoSql);
}

function listarPorUsuario(fkUsuario) {
    var instrucao = `
        SELECT fkUsuario,acertos,erros,pontuacao,dataTentativa,
        ROUND(acertos / NULLIF(acertos + erros, 0) * 100, 1) AS aproveitamento
        FROM quiz
        WHERE fkUsuario = ${fkUsuario}
        ORDER BY dataTentativa ASC, idQuiz ASC;`;
    return database.executar(instrucao);
}

function kpisPorUsuario(fkUsuario) {
    var instrucao = `
    SELECT fkUsuario,
    COUNT(*) AS tentativas,
    MAX(pontuacao) AS melhorPontuacao,
    ROUND(AVG(acertos), 1) AS mediaAcertos,
    ROUND(SUM(acertos) / NULLIF(SUM(acertos) + SUM(erros), 0) * 100, 1) AS aproveitamento
    FROM quiz
    GROUP BY fkUsuario;`;
    return database.executar(instrucao);
}

module.exports = {
    salvar,
    listarPorUsuario,
    kpisPorUsuario
};
