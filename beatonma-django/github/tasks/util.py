from datetime import datetime

from dateutil import parser as dateparser

from common.util.time import coerce_tzdatetime


def parse_datetime(text: str | None) -> datetime | None:
    if text is None:
        return None

    try:
        dt = dateparser.parse(text)
        return coerce_tzdatetime(dt)

    except TypeError:
        return None
