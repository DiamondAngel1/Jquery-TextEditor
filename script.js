tinymce.init({
    selector: '#newsEditor',
    plugins: 'image media link table lists code textcolor advlist colorpicker fontfamily emoticons insertdatetime',
    toolbar: 'undo redo | styles | bold italic underline | fontsizeselect fontfamily fontsize | forecolor backcolor | emoticons insertdatetime | alignleft aligncenter alignright | bullist numlist | image media link table | code',
    menubar: false, height: 300, branding: false, promotion: false,
    fontsize_formats: '10px 12px 14px 16px 18px 20px 24px 28px 32px 36px 48px 60px 72px',
    images_upload_handler: b => Promise.resolve('data:' + b.blob().type + ';base64,' + b.base64()),
    image_caption: true, image_title: true,
    image_class_list: [
        {title: 'Без стилю', value: ''},
        {title: 'Ліворуч', value: 'align-left'},
        {title: 'По центру', value: 'align-center'},
        {title: 'Праворуч', value: 'align-right'}
    ],
    content_style: `
        img.align-left { float: left; margin: 0 15px 15px 0; }
        img.align-center { display: block; margin: 0 auto 15px auto; }
        img.align-right { float: right; margin: 0 0 15px 15px; }
        body { font-family: Arial, sans-serif; }
    `
});

$('#saveNewsBtn').on('click', function() {
    const html = tinymce.get('newsEditor').getContent().trim();
    if (!html){
        return alert("Поле новини порожнє");
    }
    const $newsBlock = $('<div>', {
        class: 'newsBlock',
        html: html,
    });
    $('#newsContainer').prepend($newsBlock);
    tinymce.get('newsEditor').setContent('');
});