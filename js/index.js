"use-strict";
(() => {
  try {
    let input_text_getter = document.querySelector("input[type='text']"), input_time_getter = document.querySelector("input[type='time']"), input_date_getter = document.querySelector("input[type='date']"), list_update_cross = document.querySelector("select"), task_list = document.body.querySelector("aside[class='task_daily_complains']"), task_count = 0, count_lucratif_task = 0, count_ludique_task = 0,count_task_completed = {count_l:0,count_creatif:0,count_educ:0,count_luc:0,whoIstask:"",}, count_educatif_task = 0, count_creatif_task = 0, btn_add_task = document.querySelector("button"); btn_add_task.addEventListener("click", () => {
      let value_task = input_text_getter.value, value_time = input_time_getter.value, value_date = input_date_getter.value; task_list.previousElementSibling.innerHTML = `<i class="las la-calendar-alt"></i>${value_date}`; if (task_count >= 6) { Swal.fire({ icon: "error", title: "Oops...", text: "Vous ne pouvez pas depasser la limite des taches  autoriser !! qui est de 6 taches ", }); } else {
        task_count++; task_list.innerHTML += `<p class='task_cross'> <i class="las la-running"></i>${value_task} <i class="lar la-clock"></i> ${value_time}<span class='btn_delete'><i class="las la-times"></i></span><span  class='btn_completed'><i class="lar la-thumbs-up"></i></span> </p>`;
        switch (list_update_cross.selectedIndex) {
          case 0: count_ludique_task++; count_task_completed.whoIstask='ludique'; break;
          case 1: count_creatif_task++;  count_task_completed.whoIstask='creatif'; break;
          case 2: count_educatif_task++;  count_task_completed.whoIstask='educatif'; break;
          case 3: count_lucratif_task++; count_task_completed.whoIstask='lucratif'; break;
        }
        [...document.querySelectorAll("aside[class='sidebar_app']  > aside:nth-child(1) >  ul[class='task_list'] > li  span[class='point_task'] ")].map(function (elt, index) {
          switch (index) {
            case 0: elt.textContent = count_task_completed.count_l + "/" + count_ludique_task; break;
            case 1: elt.textContent = count_task_completed.count_creatif + "/" + count_creatif_task; break;
            case 2: elt.textContent = count_task_completed.count_luc + "/" + count_lucratif_task; break;
            case 3: elt.textContent = count_task_completed.count_educ + "/" + count_educatif_task; break;
          }
        });
        [...task_list.querySelectorAll("p > span[class='btn_delete']")].forEach(function (elt_btn, index) {
          elt_btn.onclick = function () {
            var parentNode = elt_btn.parentElement, delete_accept = false; const swalWithBootstrapButtons = Swal.mixin({ customClass: { confirmButton: "btn btn-primary", cancelButton: "btn btn-danger" }, buttonsStyling: false }); swalWithBootstrapButtons.fire({
              title: "Etes-vous sure?", text: "Vous ne pourriez plus revenir sur cela!", icon: "warning", showCancelButton: true,
              confirmButtonText: "Oui supprimez , cela!", cancelButtonText: "pas, supprimez!", reverseButtons: true
            }).then((result) => {
              if (result.isConfirmed) {
                delete_accept = true; swalWithBootstrapButtons.fire({
                  title: "Suppression", text: "la tache  a ete supprimez.",
                  icon: "success"
                }); parentNode.remove(); task_count--;
              } else if (result.dismiss === Swal.DismissReason.cancel
              ) { swalWithBootstrapButtons.fire({ title: "suppression", text: "Votre tache  n'a pas ete supprimez ", icon: "error" }); }
            });
          }
        });
        [...task_list.querySelectorAll("p > span[class='btn_update']")].forEach(function (elt_btn_update) { });
        [...task_list.querySelectorAll("p > span[class='btn_completed']")].forEach(function (elt_btn_completed) {
          elt_btn_completed.onclick = function () 
          { let parentElement = elt_btn_completed.parentNode; parentElement.style.background = "#111"; parentElement.remove(); 
            switch(count_task_completed.whoIstask) 
            {
                case 'ludique' : count_task_completed.count_l++; break;
                case 'creatif' : count_task_completed.count_creatif++; break;
                case 'educatif':count_task_completed.count_educ++; break;
                case 'lucratif':count_task_completed.count_luc++; break;
            }
           }
        });
      }
    }, true);
  } catch (err) { console.error(err); }
  finally { console.info("code  has execulty  !"); }
})();