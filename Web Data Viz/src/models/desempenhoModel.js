var database = require("../database/config");

function salvar(fkUsuario, acertos, erros) {
    var instrucaoSql = `
        INSERT INTO quiz (fkUsuario, acertos, erros)
        VALUES (${fkUsuario}, ${acertos}, ${erros});
    `;
    return database.executar(instrucaoSql);
}


function kpisPorUsuario(fkUsuario) {
    var instrucao = `
    SELECT fkUsuario,
    COUNT(*) AS tentativas,
    ROUND(AVG(acertos), 1) AS mediaAcertos,
    MAX(acertos) AS maxAcertos,
    SUM(acertos) AS totalAcertos,
    SUM(erros) AS totalErros,
    ROUND(SUM(acertos) / NULLIF(SUM(acertos) + SUM(erros), 0) * 100, 1) AS aproveitamento
    FROM quiz
    WHERE fkUsuario = ${fkUsuario}
    GROUP BY fkUsuario;`;
    return database.executar(instrucao);
}

function listarPorUsuario(fkUsuario) {
    var instrucao = `
        SELECT fkUsuario,acertos,erros,dataTentativa,
        ROUND(acertos / NULLIF(acertos + erros, 0) * 100, 1) AS aproveitamento
        FROM quiz
        WHERE fkUsuario = ${fkUsuario}
        ORDER BY dataTentativa ASC, idQuiz ASC;`;
    return database.executar(instrucao);
}

module.exports = {
    salvar,
    listarPorUsuario,
    kpisPorUsuario
};
