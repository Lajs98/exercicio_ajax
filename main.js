document.addEventListener('DOMContentLoaded', function () {
    const nome = document.querySelector('.profile-name');
    const username = document.querySelector('.profile-username');
    const avatar = document.querySelector('.profile-avatar');
    const repositorios = document.querySelector('.numbers-item:nth-child(1)');
    const seguidores = document.querySelector('.numbers-item:nth-child(2)');
    const seguindo = document.querySelector('.numbers-item:nth-child(3)');
    const link = document.querySelector('.profile-link');

    const usuarioGithub = 'Lajs98';

    fetch(`https://api.github.com/users/${usuarioGithub}`)
        .then(function (resposta) {
            return resposta.json();
        })
        .then(function (dados) {
            nome.innerText = dados.name;
            username.innerText = `@${dados.login}`;
            avatar.src = dados.avatar_url;
            link.href = dados.html_url;

            repositorios.innerHTML = `<h4>Repositórios</h4>${dados.public_repos}`;
            seguidores.innerHTML = `<h4>Seguidores</h4>${dados.followers}`;
            seguindo.innerHTML = `<h4>Seguindo</h4>${dados.following}`;
        })
        .catch(function (erro) {
            console.log('Erro ao buscar dados do GitHub:', erro);
        });
});