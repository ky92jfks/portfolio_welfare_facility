$(function () {
  /* ==========================================
     1. サイドヘッダーメニュー・アンカーリンクのスムーススクロール
     ========================================== */
  // ページ内の `#` から始まるリンク（ただし `href="#"` だけのものは除く）を対象
  $('a[href^="#"]').not('a[href="#"]').on('click', function (e) {
    e.preventDefault();

    const targetId = $(this).attr('href');
    const $target = $(targetId);

    if ($target.length) {
      // SP・タブレット表示（1024px以下）の場合は固定ヘッダー（64px）分のオフセットを加味
      const headerHeight = $(window).width() <= 1024 ? 64 : 0;
      const targetPosition = $target.offset().top - headerHeight;

      // SPドロワーメニューが開いている場合は閉じて背景固定を解除
      $('.js-sp-nav').removeClass('is-open');
      $('body').removeClass('is-fixed');

      $('html, body').animate(
        {
          scrollTop: targetPosition
        },
        600,
        'swing'
      );
    }
  });

  // `href="#"`（ページ最上部へのリンク）のスムーススクロール
  $('a[href="#"]').on('click', function (e) {
    e.preventDefault();

    $('.js-sp-nav').removeClass('is-open');
    $('body').removeClass('is-fixed');

    $('html, body').animate(
      {
        scrollTop: 0
      },
      600,
      'swing'
    );
  });

  /* ==========================================
     2. ページトップへ戻るボタン（Aboutセクション以降で表示）
     ========================================== */
  const $pageTop = $('.js-page-top');
  const $aboutSection = $('#about');

  function togglePageTopBtn() {
    if (!$aboutSection.length || !$pageTop.length) return;

    const scrollTop = $(window).scrollTop();
    // 画面の少し手前（ウィンドウ高さの約70%位置）にAboutセクションが差しかかったら表示
    const triggerPosition = $aboutSection.offset().top - $(window).height() * 0.7;

    if (scrollTop >= triggerPosition) {
      $pageTop.addClass('is-show');
    } else {
      $pageTop.removeClass('is-show');
    }
  }

  // スクロール時・リサイズ時・初期読み込み時に判定
  $(window).on('scroll resize', togglePageTopBtn);
  togglePageTopBtn();

  /* ==========================================
     3. SP版 右上ハンバーガーメニューの開閉
     ========================================== */
  const $menuBtn = $('.js-menu-btn');
  const $menuCloseBtn = $('.js-menu-close');
  const $spNav = $('.js-sp-nav');
  const $body = $('body');

  // メニューを開く
  $menuBtn.on('click', function () {
    $spNav.addClass('is-open');
    $body.addClass('is-fixed');
  });

  // メニューを閉じる
  $menuCloseBtn.on('click', function () {
    $spNav.removeClass('is-open');
    $body.removeClass('is-fixed');
  });

  // リサイズでPC幅（1025px以上）に戻った際、メニューが開いたままにならないようリセット
  $(window).on('resize', function () {
    if ($(window).width() > 1024 && $spNav.hasClass('is-open')) {
      $spNav.removeClass('is-open');
      $body.removeClass('is-fixed');
    }
  });
});