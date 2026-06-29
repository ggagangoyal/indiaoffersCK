import os

def test_core_files_exist():
    assert os.path.exists('manage.py')
    assert os.path.exists('core/settings.py')
    assert os.path.exists('accounts/models.py')
    assert os.path.exists('offers/models.py')
    assert os.path.exists('cashback/affiliate/adapters/impact.py')
