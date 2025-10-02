var abp = abp || {};
$(function () {
    abp.modals.lock = function () {
        var initModal = function (publicApi, args) {
            var $form = publicApi.getForm();
            var singleDatePickers = $form.find('.singledatepicker');
            singleDatePickers.attr('autocomplete', 'off');
            moment()._locale.preparse = (string) => string;
            moment()._locale.postformat = (string) => string;

            singleDatePickers.each(function () {
                var $this = $(this);
                $this.daterangepicker({
                    "singleDatePicker": true,
                    "autoUpdateInput": false,
                    "autoApply": true,
                    "opens": "center",
                    "drops": "auto",
                    "timePicker": true,
                    locale: {
                        format: 'yyyy-MM-DD HH:mm:ss'
                    }
                }, function (start, end, label) {
                    var date = start.format("yyyy-MM-DD HH:mm:ss")
                    $this.val(date);
                });

                var initDate = $this.val();
                if(initDate) {
                    var date = moment(initDate).format("yyyy-MM-DD HH:mm:ss")
                    $this.val(date);
                    $this.data('daterangepicker').setStartDate(date);
                }
            });

            $('#lockForm button[type="submit"]').on('click', function (e) {
                $form.handleDatepicker('.singledatepicker');
            });
        };
        return {
            initModal: initModal
        };
    };
});
