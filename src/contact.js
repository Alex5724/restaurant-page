export default function contactPage() {
    const content = document.querySelector('#content');
    content.classList.add('contact-content');

    const fieldset = document.createElement('fieldset');

    const submitBtn = document.createElement('button');
    submitBtn.classList.add('submit-button');
    submitBtn.textContent = 'Submit';

    const form = document.createElement('form');
    form.setAttribute('method', 'post');

    const legend = document.createElement('legend');

    legend.textContent = "What's up!";
    fieldset.appendChild(legend);

    const row1 = document.createElement('div');
    row1.classList.add('form-row');
    const row2 = document.createElement('div');
    row2.classList.add('form-row');

    const labelFirstname = document.createElement('label');
    const labelSurname = document.createElement('label');
    const labelEmail = document.createElement('label');
    const labelPhoneNumber = document.createElement('label');
    const labelTextarea = document.createElement('label');

    labelFirstname.setAttribute('for', 'firstname');
    labelSurname.setAttribute('for', 'surname');
    labelEmail.setAttribute('for', 'email');
    labelPhoneNumber.setAttribute('for', 'phone');
    labelTextarea.setAttribute('for', 'message');

    labelFirstname.textContent = 'Firstname';
    labelSurname.textContent = 'Surname';
    labelEmail.textContent = 'Email';
    labelPhoneNumber.textContent = 'Phone number';
    labelTextarea.textContent = 'Message';

    const inputFirstname = document.createElement('input');
    const inputSurname = document.createElement('input');
    const inputEmail = document.createElement('input');
    const inputPhoneNumber = document.createElement('input');

    inputFirstname.setAttribute('id', 'firstname');
    inputFirstname.setAttribute('required', '');
    inputFirstname.setAttribute('type', 'text');
    inputFirstname.setAttribute('name', 'first_name');
    inputFirstname.setAttribute('minlength', '4');
    inputFirstname.setAttribute('maxlength', '12');
    inputFirstname.setAttribute('placeholder', 'Smith');

    inputSurname.setAttribute('id', 'surname');
    inputSurname.setAttribute('required', '');
    inputSurname.setAttribute('type', 'text');
    inputSurname.setAttribute('name', 'sur_name');
    inputSurname.setAttribute('minlength', '4');
    inputSurname.setAttribute('maxlength', '30');
    inputSurname.setAttribute('placeholder', 'John');

    inputEmail.setAttribute('id', 'email');
    inputEmail.setAttribute('required', '');
    inputEmail.setAttribute('type', 'email');
    inputEmail.setAttribute('name', 'email');
    inputEmail.setAttribute('placeholder', 'abc@gmail.com');

    inputPhoneNumber.setAttribute('id', 'phone');
    inputPhoneNumber.setAttribute('required', '');
    inputPhoneNumber.setAttribute('type', 'tel');
    inputPhoneNumber.setAttribute('name', 'phone');
    inputPhoneNumber.setAttribute('placeholder', '0382591482');

    labelFirstname.appendChild(document.createElement("br"));
    labelFirstname.appendChild(inputFirstname);
    row1.appendChild(labelFirstname);

    labelSurname.appendChild(document.createElement("br"));
    labelSurname.appendChild(inputSurname);
    row1.appendChild(labelSurname);

    labelEmail.appendChild(document.createElement("br"));
    labelEmail.appendChild(inputEmail);
    row2.appendChild(labelEmail);

    labelPhoneNumber.appendChild(document.createElement("br"));
    labelPhoneNumber.appendChild(inputPhoneNumber);
    row2.appendChild(labelPhoneNumber);

    fieldset.appendChild(row1);
    fieldset.appendChild(row2);

    const textArea = document.createElement('textarea');

    textArea.setAttribute('id', 'message');
    textArea.setAttribute('required', '');
    textArea.setAttribute('name', 'message');
    textArea.setAttribute('maxlength', '500');
    textArea.setAttribute('cols', '30');
    textArea.setAttribute('rows', '5');
    textArea.setAttribute('placeholder', 'Your message...');

    labelTextarea.appendChild(document.createElement('br'));
    labelTextarea.appendChild(textArea);
    fieldset.appendChild(labelTextarea);
    const br = document.createElement('br');
    fieldset.appendChild(br);
    fieldset.appendChild(submitBtn);

    form.appendChild(fieldset);
    content.appendChild(form);
}